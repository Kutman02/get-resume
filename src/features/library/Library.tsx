import { Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Resume } from "@/entities/resume";
import { LoadBackupButton, saveBackup } from "@/features/backup";
import { useResumeDownload } from "@/features/export";
import { Button } from "@/shared/ui";
import { RenameDialog } from "./RenameDialog";
import { ResumeCard } from "./ResumeCard";

/** Список «Мои резюме». */
export function Library({ resumes }: { resumes: Resume[] }) {
  const navigate = useNavigate();
  const { download, dialog } = useResumeDownload((resume) =>
    navigate(`/resume/${resume.id}/contacts`),
  );
  const [renamed, setRenamed] = useState<Resume | null>(null);
  const sorted = useMemo(
    () => resumes.toSorted((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [resumes],
  );

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="mb-4 text-xl font-semibold">Мои резюме</h1>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-5">
          <li>
            <Link
              to="/new"
              className="flex aspect-[595/842] flex-col items-center justify-center gap-2 border-2 border-dashed border-muted/40 font-medium text-primary transition-colors hover:border-primary hover:bg-panel"
            >
              <Plus size={28} aria-hidden />
              Новое резюме
            </Link>
          </li>
          {sorted.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onDownload={() => download(resume)}
              onRename={() => setRenamed(resume)}
            />
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-muted/25 pt-5">
          <p className="min-w-64 flex-1 text-muted">
            Резюме хранятся только в этом браузере. Сохраните копию, чтобы не потерять их
            и открыть на другом устройстве.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => saveBackup(resumes)}>
              <Download size={16} aria-hidden />
              Сохранить копию
            </Button>
            <LoadBackupButton />
          </div>
        </div>
      </div>
      {dialog}
      {renamed && <RenameDialog resume={renamed} onClose={() => setRenamed(null)} />}
    </div>
  );
}
