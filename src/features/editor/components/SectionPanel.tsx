import { Download } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  findExtra,
  getSectionIds,
  getSectionTitle,
  isExtraSectionId,
  type Resume,
} from "@/entities/resume";
import { DesignPanel } from "@/features/design";
import { Button } from "@/shared/ui";
import { useEditor, type EditorView } from "../EditorContext";
import { ContactsSection } from "../sections/ContactsSection";
import { EducationSection } from "../sections/EducationSection";
import { ExperienceSection } from "../sections/ExperienceSection";
import { ExtraSection } from "../sections/ExtraSection";
import { LanguagesSection } from "../sections/LanguagesSection";
import { SkillsSection } from "../sections/SkillsSection";
import { SummarySection } from "../sections/SummarySection";

const getViewTitle = (resume: Resume, view: EditorView) =>
  view === "design" ? "Оформление" : getSectionTitle(resume, view);

interface SectionPanelProps {
  onDownload: () => void;
  isDownloading: boolean;
}

/** Форма открытого раздела и переход к следующему. */
export function SectionPanel({ onDownload, isDownloading }: SectionPanelProps) {
  const { resume, view, open } = useEditor();
  const scrollRef = useRef<HTMLDivElement>(null);
  const steps: EditorView[] = [...getSectionIds(resume), "design"];
  const next = steps[steps.indexOf(view) + 1];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [view]);

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto bg-panel">
      <div className="mx-auto max-w-xl px-4 py-5 sm:px-6">
        <h1 className="mb-4 text-xl font-semibold">{getViewTitle(resume, view)}</h1>
        <SectionForm key={view} resume={resume} view={view} />
        <div className="mt-8 flex justify-end border-t border-line pt-4">
          {next ? (
            <Button variant="primary" onClick={() => open(next)}>
              Далее: {getViewTitle(resume, next)}
            </Button>
          ) : (
            <Button variant="primary" disabled={isDownloading} onClick={onDownload}>
              <Download size={16} aria-hidden />
              {isDownloading ? "Готовим PDF…" : "Скачать PDF"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionForm({ resume, view }: { resume: Resume; view: EditorView }) {
  const { update } = useEditor();
  if (view !== "design" && isExtraSectionId(view)) {
    const extra = findExtra(resume, view);
    return extra ? <ExtraSection extra={extra} /> : null;
  }
  switch (view) {
    case "contacts":
      return <ContactsSection />;
    case "summary":
      return <SummarySection />;
    case "experience":
      return <ExperienceSection />;
    case "education":
      return <EducationSection />;
    case "skills":
      return <SkillsSection />;
    case "languages":
      return <LanguagesSection />;
    case "design":
      return <DesignPanel resume={resume} update={update} />;
  }
}
