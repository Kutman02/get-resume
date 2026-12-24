import { Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getResumeTitle, type Resume } from "@/entities/resume";
import { LoadBackupButton, saveBackup } from "@/features/backup";
import { getExportActions, useResumeExport } from "@/features/export";
import { normalize } from "@/shared/lib/text";
import { BrandNote, Button } from "@/shared/ui";
import { libraryText } from "./messages";
import { RenameDialog } from "./RenameDialog";
import { ResumeCard } from "./ResumeCard";
import { SearchInput } from "./SearchInput";

/** С какого количества резюме нужен поиск. */
const SEARCH_FROM = 6;

const matches = (resume: Resume, query: string) =>
  normalize(`${getResumeTitle(resume)} ${resume.contacts.position} ${resume.contacts.fullName}`).includes(
    normalize(query.trim()),
  );

/** Список «Мои резюме». */
export function Library({ resumes }: { resumes: Resume[] }) {
  const t = libraryText();
  const navigate = useNavigate();
  const { exportResume, dialog } = useResumeExport((resume) =>
    navigate(`/resume/${resume.id}/contacts`),
  );
  const [renamed, setRenamed] = useState<Resume | null>(null);
  const [query, setQuery] = useState("");
  const shown = useMemo(
    () =>
      resumes
        .filter((resume) => matches(resume, query))
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [resumes, query],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">{t.title}</h1>
        {resumes.length >= SEARCH_FROM && <SearchInput value={query} onChange={setQuery} />}
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">
        <li>
          <Link
            to="/new"
            className="flex aspect-[595/842] flex-col items-center justify-center gap-1.5 border-2 border-dashed border-muted/40 font-medium text-primary transition-colors hover:border-primary hover:bg-panel"
          >
            <Plus size={24} aria-hidden />
            {t.create}
          </Link>
        </li>
        {shown.map((resume) => (
          <ResumeCard
            key={resume.id}
            resume={resume}
            exportActions={getExportActions((format) => exportResume(resume, format))}
            onRename={() => setRenamed(resume)}
          />
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-4 text-muted">{t.nothingFound(query)}</p>}

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-muted/25 pt-4">
        <p className="min-w-64 flex-1 text-[13px] leading-[1.15rem] text-muted">
          <BrandNote />
          {t.storageNote}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={saveBackup}>
            <Download size={16} aria-hidden />
            {t.saveBackup}
          </Button>
          <LoadBackupButton />
        </div>
      </div>
      {dialog}
      {renamed && <RenameDialog resume={renamed} onClose={() => setRenamed(null)} />}
    </div>
  );
}
