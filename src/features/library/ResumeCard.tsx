import { Copy, Pencil, Trash2 } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { cloneResume, getResumeTitle, resumeStore, type Resume } from "@/entities/resume";
import { Sheet } from "@/features/preview";
import { reviewResume } from "@/features/review";
import { formatDate } from "@/shared/i18n";
import { Menu, showToast, type MenuAction } from "@/shared/ui";
import { libraryText } from "./messages";

interface ResumeCardProps {
  resume: Resume;
  exportActions: MenuAction[];
  onRename: () => void;
}

export function ResumeCard({ resume, exportActions, onRename }: ResumeCardProps) {
  const t = libraryText();
  const title = getResumeTitle(resume);
  const score = useMemo(() => reviewResume(resume).score, [resume]);

  function duplicate() {
    resumeStore.add(cloneResume(resume, t.copyOf(title)));
  }

  function remove() {
    resumeStore.remove(resume.id);
    showToast({
      message: t.removed(title),
      action: { label: t.restore, onClick: () => resumeStore.add(resume) },
    });
  }

  return (
    <li className="min-w-0">
      <Link
        to={`/resume/${resume.id}`}
        aria-label={t.open(title)}
        className="block transition-transform duration-150 hover:-translate-y-1"
      >
        <div inert>
          <Sheet resume={resume} firstPageOnly />
        </div>
      </Link>
      <div className="mt-1.5 flex items-start gap-1">
        <div className="min-w-0 flex-1 pt-1">
          <p className="truncate leading-[1.15rem] font-medium" title={title}>
            {title}
          </p>
          <p className="truncate text-[13px] leading-[1.15rem] text-muted">
            {t.ready(score, formatDate(resume.updatedAt))}
          </p>
        </div>
        <Menu
          label={t.actions(title)}
          actions={[
            ...exportActions,
            { label: t.rename, icon: Pencil, onSelect: onRename },
            { label: t.duplicate, icon: Copy, onSelect: duplicate },
            { label: t.remove, icon: Trash2, onSelect: remove, isDanger: true },
          ]}
        />
      </div>
    </li>
  );
}
