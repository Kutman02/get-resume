import { Trash2 } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useResume } from "@/entities/resume";
import {
  getStatusLabel,
  getVacancyTitle,
  VACANCY_STATUSES,
  vacancyStore,
  type Vacancy,
  type VacancyStatus,
} from "@/entities/vacancy";
import { formatDate } from "@/shared/i18n";
import { IconButton, showToast } from "@/shared/ui";
import { matchVacancy } from "../match/matchVacancy";
import { vacanciesText } from "./messages";

export function VacancyRow({ vacancy }: { vacancy: Vacancy }) {
  const t = vacanciesText();
  const resume = useResume(vacancy.resumeId);
  const score = useMemo(
    () => (resume && vacancy.description ? matchVacancy(resume, vacancy).score : null),
    [resume, vacancy],
  );
  const title = getVacancyTitle(vacancy);
  const details = [
    vacancy.position.trim() && vacancy.company.trim(),
    formatDate(vacancy.createdAt),
    score !== null && t.score(score),
  ].filter(Boolean);

  function remove() {
    vacancyStore.remove(vacancy.id);
    showToast({
      message: t.removed(title),
      action: { label: t.restore, onClick: () => vacancyStore.add(vacancy) },
    });
  }

  return (
    <li className="flex items-center gap-2 pr-1.5">
      <Link to={`/vacancies/${vacancy.id}`} className="min-w-0 flex-1 rounded-lg py-2 pl-3 hover:text-primary">
        <span className="block truncate font-medium">{title}</span>
        <span className="block truncate text-[13px] text-muted">{details.join(", ")}</span>
      </Link>
      <select
        aria-label={t.statusOf(title)}
        className="h-8 w-36 rounded-lg bg-field pr-7 pl-2.5 text-[13px] sm:w-44 pointer-coarse:h-11"
        value={vacancy.status}
        onChange={(event) =>
          vacancyStore.update(vacancy.id, (current) => ({
            ...current,
            status: event.target.value as VacancyStatus,
          }))
        }
      >
        {VACANCY_STATUSES.map((status) => (
          <option key={status} value={status}>
            {getStatusLabel(status)}
          </option>
        ))}
      </select>
      <IconButton icon={Trash2} tone="danger" label={t.remove(title)} onClick={remove} />
    </li>
  );
}
