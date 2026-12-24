import { useState, type FormEvent } from "react";
import { getResumeTitle, resumeStore, type Resume } from "@/entities/resume";
import { Button, Dialog, TextField } from "@/shared/ui";
import { libraryText } from "./messages";

export function RenameDialog({ resume, onClose }: { resume: Resume; onClose: () => void }) {
  const t = libraryText();
  const [name, setName] = useState(getResumeTitle(resume));

  function save(event: FormEvent) {
    event.preventDefault();
    resumeStore.update(resume.id, (current) => ({ ...current, name: name.trim() }));
    onClose();
  }

  return (
    <Dialog title={t.nameDialog} onClose={onClose}>
      <form onSubmit={save}>
        <TextField
          label={t.name}
          hint={t.nameHint}
          autoFocus
          value={name}
          onChange={setName}
        />
        <div className="mt-5 flex justify-end gap-2">
          <Button onClick={onClose}>{t.cancel}</Button>
          <Button type="submit" variant="primary">
            {t.save}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
