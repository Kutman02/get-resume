import { downloadBlob } from "@/shared/lib/files";
import { showToast } from "@/shared/ui";
import { exportText } from "./messages";

/** Умеет ли устройство отправлять файлы в мессенджеры и почту. */
export function canShareFiles(): boolean {
  const probe = new File([""], "resume.pdf", { type: "application/pdf" });
  return typeof navigator.canShare === "function" && navigator.canShare({ files: [probe] });
}

/** Открывает системное окно «Поделиться». */
export async function shareFile(file: File): Promise<void> {
  try {
    await navigator.share({ files: [file], title: file.name });
  } catch (error) {
    const reason = error instanceof DOMException ? error.name : "";
    if (reason === "AbortError") return;
    if (reason === "NotAllowedError") {
      // Файл собирался дольше, чем браузер помнит нажатие: просим нажать ещё раз.
      showToast({
        message: exportText().readyToShare,
        action: { label: exportText().send, onClick: () => void shareFile(file) },
      });
      return;
    }
    downloadBlob(file, file.name);
    showToast({ message: exportText().savedInstead });
  }
}
