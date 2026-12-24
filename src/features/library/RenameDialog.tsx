import { useState, type FormEvent } from "react";
import { getResumeTitle, resumeStore, type Resume } from "@/entities/resume";
import { Button, Dialog, TextField } from "@/shared/ui";

export function RenameDialog({ resume, onClose }: { resume: Resume; onClose: () => void }) {
  const [name, setName] = useState(getResumeTitle(resume));

  function save(event: FormEvent) {
    event.preventDefault();
    resumeStore.update(resume.id, (current) => ({ ...current, name: name.trim() }));
    onClose();
  }

  return (
    <Dialog title="Название резюме" onClose={onClose}>
      <form onSubmit={save}>
        <TextField
          label="Название"
          hint="Его видите только вы, в самом резюме его нет."
          autoFocus
          value={name}
          onChange={setName}
        />
        <div className="mt-5 flex justify-end gap-2">
          <Button onClick={onClose}>Отмена</Button>
          <Button type="submit" variant="primary">
            Сохранить
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
