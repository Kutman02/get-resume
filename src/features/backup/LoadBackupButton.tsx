import { Upload } from "lucide-react";
import { useRef } from "react";
import { Button, showToast } from "@/shared/ui";
import { loadBackup } from "./backup";
import { backupText } from "./messages";

export function LoadBackupButton() {
  const t = backupText();
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    try {
      const { resumes, vacancies } = await loadBackup(file);
      const loaded = [
        resumes > 0 && t.resumes(resumes),
        vacancies > 0 && t.vacancies(vacancies),
      ].filter(Boolean);
      showToast({ message: loaded.length > 0 ? t.loaded(loaded.join(", ")) : t.nothingNew });
    } catch {
      showToast({ tone: "error", message: t.wrongFile });
    }
  }

  return (
    <>
      <Button onClick={() => inputRef.current?.click()}>
        <Upload size={16} aria-hidden />
        {t.load}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Сбрасываем выбор, чтобы тот же файл можно было выбрать ещё раз.
          event.target.value = "";
          if (file) void handleFile(file);
        }}
      />
    </>
  );
}
