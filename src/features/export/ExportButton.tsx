import clsx from "clsx";
import { ChevronDown, Download } from "lucide-react";
import type { Resume } from "@/entities/resume";
import { Button, Menu } from "@/shared/ui";
import { getExportActions } from "./exportActions";
import { exportText } from "./messages";
import { useResumeExport } from "./useResumeExport";

interface ExportButtonProps {
  resume: Resume;
  onFillContacts: () => void;
  variant: "marker" | "primary";
  /** Куда раскрывать список форматов. */
  placement: "up" | "down";
  /** На узком экране оставить вместо надписи только «PDF». */
  isCompact?: boolean;
}

/** «Скачать PDF» одним нажатием и остальные форматы под стрелкой. */
export function ExportButton({
  resume,
  onFillContacts,
  variant,
  placement,
  isCompact = false,
}: ExportButtonProps) {
  const t = exportText();
  const { exportResume, isExporting, dialog } = useResumeExport(onFillContacts);
  const caption = isExporting ? t.preparing : t.download;
  const wordClass = clsx(isCompact && "max-sm:sr-only");
  return (
    <div className="flex shrink-0">
      <Button
        variant={variant}
        className="rounded-r-none"
        disabled={isExporting}
        onClick={() => exportResume(resume, "pdf")}
      >
        <Download size={16} aria-hidden />
        <span>
          <span className={wordClass}>{caption.before}</span>
          PDF
          <span className={wordClass}>{caption.after}</span>
        </span>
      </Button>
      <Menu
        label={t.otherFormats}
        placement={placement}
        actions={getExportActions((format) => exportResume(resume, format))}
        renderTrigger={(props) => (
          <Button
            variant={variant}
            aria-label={t.otherFormats}
            title={t.otherFormats}
            className="ml-px rounded-l-none px-1.5!"
            disabled={isExporting}
            {...props}
          >
            <ChevronDown size={16} aria-hidden />
          </Button>
        )}
      />
      {dialog}
    </div>
  );
}
