import { Copy, Download, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { cloneResume, getResumeTitle, resumeStore, type Resume } from "@/entities/resume";
import { Sheet } from "@/features/preview";
import { Menu, showToast } from "@/shared/ui";

interface ResumeCardProps {
  resume: Resume;
  onDownload: () => void;
  onRename: () => void;
}

const dateFormat = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" });

export function ResumeCard({ resume, onDownload, onRename }: ResumeCardProps) {
  const title = getResumeTitle(resume);

  function duplicate() {
    resumeStore.add(cloneResume(resume, `${title} (копия)`));
  }

  function remove() {
    resumeStore.remove(resume.id);
    showToast({
      message: `Удалено: ${title}`,
      action: { label: "Вернуть", onClick: () => resumeStore.add(resume) },
    });
  }

  return (
    <li className="min-w-0">
      <Link
        to={`/resume/${resume.id}`}
        aria-label={`Открыть: ${title}`}
        className="block transition-transform duration-150 hover:-translate-y-1"
      >
        <div inert>
          <Sheet resume={resume} firstPageOnly />
        </div>
      </Link>
      <div className="mt-2 flex items-start gap-1">
        <div className="min-w-0 flex-1 pt-1.5">
          <p className="truncate font-medium" title={title}>
            {title}
          </p>
          <p className="truncate text-[13px] text-muted">
            {dateFormat.format(new Date(resume.updatedAt))}
          </p>
        </div>
        <Menu
          label={`Действия: ${title}`}
          actions={[
            { label: "Скачать PDF", icon: Download, onSelect: onDownload },
            { label: "Переименовать", icon: Pencil, onSelect: onRename },
            { label: "Дублировать", icon: Copy, onSelect: duplicate },
            { label: "Удалить", icon: Trash2, onSelect: remove, isDanger: true },
          ]}
        />
      </div>
    </li>
  );
}
