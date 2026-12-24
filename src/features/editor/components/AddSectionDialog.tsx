import { useState, type FormEvent } from "react";
import { createExtraSection, extraSectionId } from "@/entities/resume";
import { getSuggestionLanguage, SECTION_NAMES } from "@/features/suggestions";
import { Button, Dialog, SuggestionChips, TextField } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { editorText } from "../messages";

export function AddSectionDialog({ onClose }: { onClose: () => void }) {
  const t = editorText();
  const { resume, update, open } = useEditor();
  const language = getSuggestionLanguage(resume.design.language);
  const [title, setTitle] = useState("");

  function add(name: string) {
    const section = createExtraSection(name.trim());
    update((current) => ({ ...current, extras: [...current.extras, section] }));
    open(extraSectionId(section));
    onClose();
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (title.trim()) add(title);
  }

  return (
    <Dialog title={t.addSectionTitle} onClose={onClose}>
      <SuggestionChips items={SECTION_NAMES.map((name) => name[language])} onPick={add} />
      <form className="mt-5 flex items-end gap-2" onSubmit={submit}>
        <TextField
          label={t.ownSectionName}
          className="flex-1"
          value={title}
          onChange={setTitle}
        />
        <Button type="submit" variant="primary" className="h-9 pointer-coarse:h-11" disabled={!title.trim()}>
          {t.add}
        </Button>
      </form>
    </Dialog>
  );
}
