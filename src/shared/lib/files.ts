/** Скачивает файл, собранный прямо в браузере. */
export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  // Safari на iPhone начинает читать файл не сразу, поэтому ссылку освобождаем позже.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Убирает символы, запрещённые в именах файлов Windows и macOS. */
export const toFileName = (name: string): string =>
  name.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim();
