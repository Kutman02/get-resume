import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  findExtra,
  getSectionIds,
  getSectionTitle,
  isExtraSectionId,
  type Resume,
} from "@/entities/resume";
import { DesignPanel } from "@/features/design";
import { ExportButton } from "@/features/export";
import { Button, KyrgyzLetters } from "@/shared/ui";
import { isTool, useEditor, type EditorView } from "../EditorContext";
import { editorText } from "../messages";
import { ContactsSection } from "../sections/ContactsSection";
import { EducationSection } from "../sections/EducationSection";
import { ExperienceSection } from "../sections/ExperienceSection";
import { ExtraSection } from "../sections/ExtraSection";
import { LanguagesSection } from "../sections/LanguagesSection";
import { SkillsSection } from "../sections/SkillsSection";
import { SummarySection } from "../sections/SummarySection";
import { CheckView } from "./CheckView";

const getViewTitle = (resume: Resume, view: EditorView) =>
  isTool(view) ? editorText()[view] : getSectionTitle(resume, view);

/** Форма открытого раздела. Внизу всегда видно, куда идти дальше. */
export function SectionPanel() {
  const { resume, view } = useEditor();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [view]);

  return (
    <div className="flex h-full flex-col bg-panel">
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl px-4 py-3.5 sm:px-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h1 className="text-lg leading-6 font-semibold">{getViewTitle(resume, view)}</h1>
            {resume.design.language === "ky" && !isTool(view) && <KyrgyzLetters />}
          </div>
          <SectionForm key={view} view={view} />
        </div>
      </div>
      <Steps />
    </div>
  );
}

function Steps() {
  const { resume, view, open } = useEditor();
  const t = editorText();
  const steps: EditorView[] = [...getSectionIds(resume), "design", "check"];
  const index = steps.indexOf(view);
  const previous = steps[index - 1];
  const next = steps[index + 1];
  return (
    <div className="shrink-0 border-t border-line">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-2 px-4 py-2 sm:px-5">
        {previous ? (
          <Button variant="quiet" className="-ml-3" onClick={() => open(previous)}>
            <ArrowLeft size={16} aria-hidden />
            {t.back}
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button variant="primary" className="min-w-0 shrink!" onClick={() => open(next)}>
            <span className="truncate">{t.next(getViewTitle(resume, next))}</span>
          </Button>
        ) : (
          <ExportButton
            resume={resume}
            variant="primary"
            placement="up"
            onFillContacts={() => open("contacts")}
          />
        )}
      </div>
    </div>
  );
}

function SectionForm({ view }: { view: EditorView }) {
  const { resume, update } = useEditor();
  if (!isTool(view) && isExtraSectionId(view)) {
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
    case "check":
      return <CheckView />;
  }
}
