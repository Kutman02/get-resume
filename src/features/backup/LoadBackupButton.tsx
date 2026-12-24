import { Upload } from "lucide-react";
import { useRef } from "react";
import { Button, showToast } from "@/shared/ui";
import { loadBackup } from "./backup";

export function LoadBackupButton() {
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    try {
      const count = await loadBackup(file);
      showToast({
        message: count > 0 ? `Загружено резюме: ${count}` : "Все резюме из этого файла уже здесь",
      });
    } catch {
      showToast({
        tone: "error",
        message: "Файл не подходит. Выберите копию, сохранённую в Get Resume (.json).",
      });
    }
  }

  return (
    <>
      <Button onClick={() => inputRef.current?.click()}>
        <Upload size={16} aria-hidden />
        Загрузить копию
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
