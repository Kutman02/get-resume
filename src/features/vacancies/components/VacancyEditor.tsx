import clsx from "clsx";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useResume } from "@/entities/resume";
import type { Vacancy } from "@/entities/vacancy";
import { Tabs } from "@/shared/ui";
import { matchVacancy } from "../match/matchVacancy";
import { InterviewTab } from "./InterviewTab";
import { LetterTab } from "./LetterTab";
import { MatchTab } from "./MatchTab";
import { vacanciesText } from "./messages";
import { VacancyForm } from "./VacancyForm";

export type VacancyTab = "vacancy" | "match" | "letter" | "interview";

interface VacancyEditorProps {
  vacancy: Vacancy;
  tab: VacancyTab;
  onTabChange: (tab: VacancyTab) => void;
}

/** Вакансия слева, помощь по ней справа. На телефоне вакансия становится первой вкладкой. */
export function VacancyEditor({ vacancy, tab, onTabChange }: VacancyEditorProps) {
  const t = vacanciesText();
  const resume = useResume(vacancy.resumeId);
  const hasText = vacancy.description.trim() !== "";
  const match = useMemo(
    () => (resume && hasText ? matchVacancy(resume, vacancy) : null),
    [resume, vacancy, hasText],
  );
  const isFormOpen = tab === "vacancy";
  // На большом экране форма видна всегда, поэтому справа для неё показываем первую вкладку помощи.
  const helpTab = isFormOpen ? "match" : tab;

  const renderTabs = (active: VacancyTab) => (
    <Tabs<VacancyTab>
      label={t.tabs.label}
      active={active}
      onChange={onTabChange}
      tabs={[
        { id: "vacancy", label: t.tabs.vacancy, className: "lg:hidden" },
        {
          id: "match",
          label: t.tabs.match,
          note: match?.score != null ? `${match.score}%` : undefined,
        },
        { id: "letter", label: t.tabs.letter },
        { id: "interview", label: t.tabs.interview },
      ]}
    />
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <div className="lg:hidden">{renderTabs(tab)}</div>
      <main
        className={clsx(
          "min-h-0 overflow-y-auto bg-panel px-4 py-3.5 sm:px-5 lg:w-[27rem] lg:shrink-0 lg:border-r lg:border-line",
          isFormOpen ? "max-lg:flex-1" : "max-lg:hidden",
        )}
      >
        <h1 className="mb-2 text-lg leading-6 font-semibold">{t.form.title}</h1>
        <VacancyForm vacancy={vacancy} />
      </main>
      <div
        className={clsx(
          "flex min-h-0 flex-1 flex-col bg-panel",
          isFormOpen && "max-lg:hidden",
        )}
      >
        <div className="max-lg:hidden">{renderTabs(helpTab)}</div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="max-w-2xl px-4 py-4 sm:px-5">
            {helpTab === "interview" ? (
              <InterviewTab resume={resume} vacancy={vacancy} match={match} />
            ) : !hasText ? (
              <p className="text-muted">{t.pasteFirst}</p>
            ) : !resume || !match ? (
              <p className="text-muted">
                {t.chooseResume}{" "}
                <Link to="/new" className="font-medium text-primary underline">
                  {t.createResume}
                </Link>
              </p>
            ) : helpTab === "letter" ? (
              <LetterTab key={resume.id} resume={resume} vacancy={vacancy} match={match} />
            ) : (
              <MatchTab resume={resume} vacancy={vacancy} match={match} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
