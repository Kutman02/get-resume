import { ArrowLeft, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { getResumeTitle, useSaveStatus } from "@/entities/resume";
import { AppBar, Button } from "@/shared/ui";
import { useEditor } from "../EditorContext";

interface EditorBarProps {
  onDownload: () => void;
  isDownloading: boolean;
}

export function EditorBar({ onDownload, isDownloading }: EditorBarProps) {
  const { resume } = useEditor();
  return (
    <AppBar>
      <Link
        to="/"
        aria-label="К списку резюме"
        title="К списку резюме"
        className="-ml-1 inline-flex size-9 shrink-0 items-center justify-center rounded-lg hover:bg-frame-raised pointer-coarse:size-11"
      >
        <ArrowLeft size={20} aria-hidden />
      </Link>
      <div className="min-w-0 flex-1 leading-[1.15rem]">
        <p className="truncate font-medium">{getResumeTitle(resume)}</p>
        <SaveNote />
      </div>
      <Button variant="marker" disabled={isDownloading} onClick={onDownload}>
        <Download size={16} aria-hidden />
        {isDownloading ? "Готовим…" : "Скачать PDF"}
      </Button>
    </AppBar>
  );
}

function SaveNote() {
  const status = useSaveStatus();
  if (status === "failed") {
    return (
      <p role="alert" className="truncate text-xs font-medium text-marker">
        Не сохранено: память браузера заполнена
      </p>
    );
  }
  return (
    <p className="truncate text-xs text-frame-text">
      {status === "saving" ? "Сохраняем…" : "Сохранено в этом браузере"}
    </p>
  );
}
