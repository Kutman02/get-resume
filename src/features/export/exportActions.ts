import { ClipboardCopy, FileDown, FileText, Share2 } from "lucide-react";
import type { MenuAction } from "@/shared/ui";
import { exportText } from "./messages";
import { canShareFiles } from "./share";
import type { ExportFormat } from "./useResumeExport";

/** Пункты меню выгрузки: одни и те же в редакторе и в списке резюме. */
export function getExportActions(onSelect: (format: ExportFormat) => void): MenuAction[] {
  const t = exportText();
  return [
    { label: t.pdf, icon: FileDown, onSelect: () => onSelect("pdf") },
    { label: t.word, icon: FileText, onSelect: () => onSelect("word") },
    ...(canShareFiles()
      ? [{ label: t.share, icon: Share2, onSelect: () => onSelect("share") }]
      : []),
    { label: t.text, icon: ClipboardCopy, onSelect: () => onSelect("text") },
  ];
}
