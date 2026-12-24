import { Plus, X } from "lucide-react";
import { useState } from "react";
import { createLink, type Contacts } from "@/entities/resume";
import { PhotoPicker } from "@/features/photo";
import { getSuggestionLanguage, searchCities, searchPositions } from "@/features/suggestions";
import { Button, Combobox, IconButton, TextField } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { useListField } from "../useListField";
import { sectionText } from "./messages";

const EMAIL_PATTERN = /^\S+@\S+\.\S{2,}$/;

export function ContactsSection() {
  const t = sectionText().contacts;
  const { resume, update } = useEditor();
  const language = getSuggestionLanguage(resume.design.language);
  const { contacts } = resume;
  const [isEmailLeft, setIsEmailLeft] = useState(true);

  const change = (patch: Partial<Contacts>) =>
    update((current) => ({ ...current, contacts: { ...current.contacts, ...patch } }));

  const email = contacts.email.trim();
  const isEmailWrong = isEmailLeft && email !== "" && !EMAIL_PATTERN.test(email);

  return (
    <div className="space-y-2.5">
      <div className="flex gap-3.5">
        <PhotoPicker photo={contacts.photo} onChange={(photo) => change({ photo })} />
        <div className="min-w-0 flex-1 space-y-2.5">
          <TextField
            label={t.fullName}
            autoComplete="name"
            value={contacts.fullName}
            onChange={(fullName) => change({ fullName })}
          />
          <Combobox
            label={t.position}
            autoComplete="organization-title"
            getOptions={(text) => searchPositions(text, language)}
            value={contacts.position}
            onChange={(position) => change({ position })}
          />
        </div>
      </div>
      <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
        <TextField
          label={t.phone}
          type="tel"
          autoComplete="tel"
          placeholder="+996 555 123 456"
          value={contacts.phone}
          onChange={(phone) => change({ phone })}
        />
        <TextField
          label={t.email}
          type="email"
          autoComplete="email"
          placeholder="name@mail.com"
          warning={isEmailWrong ? t.emailWrong : undefined}
          value={contacts.email}
          onFocus={() => setIsEmailLeft(false)}
          onBlur={() => setIsEmailLeft(true)}
          onChange={(value) => change({ email: value })}
        />
        <Combobox
          label={t.city}
          autoComplete="address-level2"
          placeholder="Бишкек"
          getOptions={(text) => searchCities(text, language)}
          value={contacts.city}
          onChange={(city) => change({ city })}
        />
      </div>
      <Links />
    </div>
  );
}

function Links() {
  const t = sectionText().contacts;
  const links = useListField(
    (current) => current.contacts.links,
    (current, next) => ({ ...current, contacts: { ...current.contacts, links: next } }),
  );
  return (
    <div>
      <ul className="space-y-2.5 not-empty:mb-2">
        {links.items.map((link, index) => (
          <li key={link.id} className="flex items-end gap-1">
            <TextField
              label={t.link(index + 1)}
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="instagram.com/name"
              className="flex-1"
              value={link.url}
              onChange={(url) => links.change(link.id, { url })}
            />
            <IconButton
              icon={X}
              label={t.removeLink(index + 1)}
              className="mb-0.5 pointer-coarse:mb-0"
              onClick={() => links.remove(index, t.linkRemoved)}
            />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2.5">
        <Button onClick={() => links.add(createLink())}>
          <Plus size={16} aria-hidden />
          {t.addLink}
        </Button>
        {links.items.length === 0 && (
          <p className="text-[13px] text-muted">{t.linkHint}</p>
        )}
      </div>
    </div>
  );
}
