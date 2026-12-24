import { Plus, X } from "lucide-react";
import { useState } from "react";
import { createLink, type Contacts } from "@/entities/resume";
import { PhotoPicker } from "@/features/photo";
import { Button, IconButton, TextField } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { useListField } from "../useListField";

const EMAIL_PATTERN = /^\S+@\S+\.\S{2,}$/;

export function ContactsSection() {
  const { resume, update } = useEditor();
  const { contacts } = resume;
  const [isEmailLeft, setIsEmailLeft] = useState(true);
  const links = useListField(
    (current) => current.contacts.links,
    (current, next) => ({ ...current, contacts: { ...current.contacts, links: next } }),
  );

  const change = (patch: Partial<Contacts>) =>
    update((current) => ({ ...current, contacts: { ...current.contacts, ...patch } }));

  const email = contacts.email.trim();
  const isEmailWrong = isEmailLeft && email !== "" && !EMAIL_PATTERN.test(email);

  return (
    <div className="space-y-4">
      <PhotoPicker photo={contacts.photo} onChange={(photo) => change({ photo })} />
      <TextField
        label="Имя и фамилия"
        autoComplete="name"
        value={contacts.fullName}
        onChange={(fullName) => change({ fullName })}
      />
      <TextField
        label="Желаемая должность"
        hint="Любая. От неё зависят подсказки в других разделах."
        autoComplete="organization-title"
        value={contacts.position}
        onChange={(position) => change({ position })}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Телефон"
          type="tel"
          autoComplete="tel"
          placeholder="+996 555 123 456"
          value={contacts.phone}
          onChange={(phone) => change({ phone })}
        />
        <TextField
          label="Почта"
          type="email"
          autoComplete="email"
          placeholder="name@mail.com"
          warning={isEmailWrong ? "Похоже на ошибку. Нужен адрес вида name@mail.com" : undefined}
          value={contacts.email}
          onFocus={() => setIsEmailLeft(false)}
          onBlur={() => setIsEmailLeft(true)}
          onChange={(value) => change({ email: value })}
        />
      </div>
      <TextField
        label="Город"
        autoComplete="address-level2"
        placeholder="Бишкек"
        value={contacts.city}
        onChange={(city) => change({ city })}
      />

      <div>
        <p className="mb-1 font-medium">Ссылки</p>
        <p className="mb-2 text-[13px] text-muted">Портфолио, Instagram, LinkedIn, GitHub.</p>
        <ul className="mb-2 space-y-2 empty:hidden">
          {links.items.map((link, index) => (
            <li key={link.id} className="flex items-end gap-1">
              <TextField
                label={`Ссылка ${index + 1}`}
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
                label={`Удалить ссылку ${index + 1}`}
                className="mb-1"
                onClick={() => links.remove(index, "Ссылка удалена")}
              />
            </li>
          ))}
        </ul>
        <Button onClick={() => links.add(createLink())}>
          <Plus size={16} aria-hidden />
          Добавить ссылку
        </Button>
      </div>
    </div>
  );
}
