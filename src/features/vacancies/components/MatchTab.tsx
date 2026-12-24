import { Check, CopyPlus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { addSkills, cloneResume, resumeStore, type Resume } from "@/entities/resume";
import { getVacancyTitle, vacancyStore, type Vacancy } from "@/entities/vacancy";
import { getSuggestionLanguage, translatePhrase } from "@/features/suggestions";
import { Button, showToast, SuggestionChips } from "@/shared/ui";
import { describeCondition, type Condition } from "../match/conditions";
import type { Match } from "../match/matchVacancy";
import { vacanciesText } from "./messages";

interface MatchTabProps {
  resume: Resume;
  vacancy: Vacancy;
  match: Match;
}

/** Чего просит вакансия, что из этого есть в резюме и чего не хватает. */
export function MatchTab({ resume, vacancy, match }: MatchTabProps) {
  const t = vacanciesText();
  const { score, found, missing, conditions } = match;
  if (score === null) {
    return <p className="text-muted">{t.match.nothing}</p>;
  }
  return (
    <div className="space-y-5">
      <p className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold tabular-nums">{score}%</span>
        <span className="text-muted">{t.match.score}</span>
      </p>

      {missing.length > 0 && (
        <section>
          <h2 className="font-semibold">{t.match.missing}</h2>
          <p className="mb-2 text-[13px] text-muted">{t.match.missingHint}</p>
          <SuggestionChips
            items={missing}
            onPick={(skill) => {
              resumeStore.update(resume.id, (current) => addSkills(current, skill));
              showToast({
                message: t.match.skillAdded(skill),
                action: { label: t.restore, onClick: () => resumeStore.undo(resume.id) },
              });
            }}
          />
        </section>
      )}
      <Conditions items={conditions} />
      {found.length > 0 && (
        <section>
          <h2 className="mb-2 font-semibold">{t.match.found}</h2>
          <ul className="flex flex-wrap gap-1.5">
            {found.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-1 rounded-md bg-field py-0.5 pr-2 pl-1 text-[13px]"
              >
                <Check size={14} className="text-primary" aria-hidden />
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}
      <TailorResume resume={resume} vacancy={vacancy} />
    </div>
  );
}

function Conditions({ items }: { items: Condition[] }) {
  const t = vacanciesText().match;
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="mb-1 font-semibold">{t.conditions}</h2>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const { label, note } = describeCondition(item);
          return (
            <li key={label} className="flex items-start gap-1.5">
              {item.isMet ? (
                <Check size={16} className="mt-0.5 shrink-0 text-primary" role="img" aria-label={t.isMet} />
              ) : (
                <X size={16} className="mt-0.5 shrink-0 text-danger" role="img" aria-label={t.isNotMet} />
              )}
              <span>
                {label}: <span className="text-muted">{note}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Отдельная копия под вакансию: основное резюме остаётся как было. */
function TailorResume({ resume, vacancy }: { resume: Resume; vacancy: Vacancy }) {
  const t = vacanciesText().match;
  const navigate = useNavigate();

  function tailor() {
    const name = [getVacancyTitle(vacancy), vacancy.company.trim()].filter(Boolean).join(", ");
    const copy = cloneResume(resume, name);
    const position = vacancy.position.trim();
    if (position) {
      copy.contacts.position = translatePhrase(
        position,
        getSuggestionLanguage(resume.design.language),
      );
    }
    resumeStore.add(copy);
    vacancyStore.update(vacancy.id, (current) => ({ ...current, resumeId: copy.id }));
    showToast({ message: t.tailored });
    navigate(`/resume/${copy.id}/summary`);
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg bg-field py-2.5 pr-2 pl-3">
      <p className="min-w-56 flex-1 text-[13px] leading-[1.15rem]">{t.tailorHint}</p>
      <Button onClick={tailor}>
        <CopyPlus size={16} aria-hidden />
        {t.tailor}
      </Button>
    </div>
  );
}
