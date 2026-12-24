import { useState, type FormEvent } from "react";
import { createExtraSection, extraSectionId } from "@/entities/resume";
import { Button, Dialog, SuggestionChips, TextField } from "@/shared/ui";
import { useEditor } from "../EditorContext";

const POPULAR_SECTIONS = [
  "Проекты",
  "Курсы и сертификаты",
  "Достижения",
  "Водительские права",
  "Волонтёрство",
  "Рекомендации",
  "Публикации",
  "Интересы",
];

export function AddSectionDialog({ onClose }: { onClose: () => void }) {
  const { update, open } = useEditor();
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
    <Dialog title="Какой раздел добавить?" onClose={onClose}>
      <SuggestionChips items={POPULAR_SECTIONS} onPick={add} />
      <form className="mt-5 flex items-end gap-2" onSubmit={submit}>
        <TextField
          label="Или своё название"
          className="flex-1"
          value={title}
          onChange={setTitle}
        />
        <Button type="submit" variant="primary" className="h-10" disabled={!title.trim()}>
          Добавить
        </Button>
      </form>
    </Dialog>
  );
}
