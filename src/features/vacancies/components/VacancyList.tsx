import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useResumes } from "@/entities/resume";
import {
  createVacancy,
  getStatusLabel,
  VACANCY_STATUSES,
  vacancyStore,
  type Vacancy,
  type VacancyStatus,
} from "@/entities/vacancy";
import { Button } from "@/shared/ui";
import { vacanciesText } from "./messages";
import { VacancyRow } from "./VacancyRow";

/** Все вакансии человека: куда откликнулся и чем закончилось. */
export function VacancyList({ vacancies }: { vacancies: Vacancy[] }) {
  const t = vacanciesText();
  const navigate = useNavigate();
  const resumes = useResumes();
  const [filter, setFilter] = useState<VacancyStatus | null>(null);
  const shown = useMemo(
    () =>
      vacancies
        .filter((vacancy) => filter === null || vacancy.status === filter)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [vacancies, filter],
  );

  function add() {
    // Если резюме несколько, подходящее подберётся по тексту вакансии, см. match/pickResume.ts.
    const vacancy = createVacancy({ resumeId: resumes.length === 1 ? resumes[0]?.id : "" });
    vacancyStore.add(vacancy);
    navigate(`/vacancies/${vacancy.id}`);
  }

  const addButton = (
    <Button variant="primary" onClick={add}>
      <Plus size={16} aria-hidden />
      {t.add}
    </Button>
  );

  if (vacancies.length === 0) {
    return (
      <div className="mx-auto max-w-md px-5 py-14">
        <h1 className="mb-2 text-xl font-semibold">{t.intro.title}</h1>
        <p className="mb-3 text-muted">{t.intro.lead}</p>
        <ul className="mb-5 list-disc space-y-1 pl-5">
          {t.intro.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {addButton}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">{t.title}</h1>
        {addButton}
      </div>
      <StatusFilter vacancies={vacancies} value={filter} onChange={setFilter} />
      <ul className="divide-y divide-line rounded-lg border border-line bg-panel">
        {shown.map((vacancy) => (
          <VacancyRow key={vacancy.id} vacancy={vacancy} />
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-3 text-muted">{t.noneWithStatus}</p>}
    </div>
  );
}

interface StatusFilterProps {
  vacancies: Vacancy[];
  value: VacancyStatus | null;
  onChange: (value: VacancyStatus | null) => void;
}

function StatusFilter({ vacancies, value, onChange }: StatusFilterProps) {
  const t = vacanciesText();
  const options = [
    { status: null, label: t.all, count: vacancies.length },
    ...VACANCY_STATUSES.map((status) => ({
      status,
      label: getStatusLabel(status),
      count: vacancies.filter((vacancy) => vacancy.status === status).length,
    })),
  ].filter((option) => option.count > 0 || option.status === value);

  return (
    <div role="group" aria-label={t.filter} className="mb-3 flex flex-wrap gap-1.5">
      {options.map(({ status, label, count }) => (
        <button
          key={label}
          type="button"
          aria-pressed={status === value}
          className="rounded-md bg-panel px-2.5 py-1 text-[13px] transition-colors hover:text-primary aria-pressed:bg-primary aria-pressed:text-white pointer-coarse:py-2.5"
          onClick={() => onChange(status)}
        >
          {label} <span className="tabular-nums opacity-70">{count}</span>
        </button>
      ))}
    </div>
  );
}
