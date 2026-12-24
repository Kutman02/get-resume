import { useEffect } from "react";
import { resumeStore } from "@/entities/resume";
import { showToast } from "@/shared/ui";
import { editorText } from "./messages";

/**
 * Ctrl+Z отменяет, Ctrl+Shift+Z и Ctrl+Y возвращают (на Mac с клавишей Cmd).
 * Поля с пометкой data-own-undo ещё не попали в резюме, там отмену выполняет сам браузер.
 */
export function useHotkeys(resumeId: string): void {
  useEffect(() => {
    function handle(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      if (event.target instanceof Element && event.target.closest("dialog, [data-own-undo]")) return;

      // code, а не key: на русской раскладке клавиша Z даёт букву «я».
      if (event.code === "KeyZ" && !event.shiftKey) resumeStore.undo(resumeId);
      else if (event.code === "KeyZ" || event.code === "KeyY") resumeStore.redo(resumeId);
      else if (event.code === "KeyS") showToast({ message: editorText().savesItself });
      else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [resumeId]);
}
