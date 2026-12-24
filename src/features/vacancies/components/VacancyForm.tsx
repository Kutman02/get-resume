import { getResumeTitle, useResumes } from "@/entities/resume";
import {
  getStatusLabel,
  VACANCY_STATUSES,
  vacancyStore,
  type Vacancy,
  type VacancyStatus,
} from "@/entities/vacancy";
import { searchPositions } from "@/features/suggestions";
import { getLanguage } from "@/shared/i18n";
import { Combobox, SelectField, TextArea, TextField } from "@/shared/ui";
import { pickResume } from "../match/pickResume";
import { readPastedText } from "../readPastedText";
import { vacanciesText } from "./messages";

/** Короче этого текст ещё не похож на вакансию. */
const MIN_TEXT_LENGTH = 40;

/** Что известно о вакансии и каким резюме на неё откликаемся. */
export function VacancyForm({ vacancy }: { vacancy: Vacancy }) {
  const t = vacanciesText().form;
  const resumes = useResumes();
  const change = (patch: Partial<Vacancy>) =>
    vacancyStore.update(vacancy.id, (current) => ({ ...current, ...patch }));

  function changeDescription(description: string) {
    vacancyStore.update(vacancy.id, (current) => {
      const isLong = description.length > MIN_TEXT_LENGTH;
      // Разбираем только вставку: пока человек печатает, поля сами не меняются.
      const next =
        current.description === "" && isLong
          ? readPastedText(current, description)
          : { ...current, description };
      if (next.resumeId || !isLong) return next;
      return { ...next, resumeId: pickResume(resumes, next)?.id ?? "" };
    });
  }

  return (
    <div className="space-y-2.5">
      <TextArea
        label={t.text}
        hint={vacancy.description ? undefined : t.textHint}
        rows={8}
        value={vacancy.description}
        onChange={changeDescription}
      />
      <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
        <Combobox
          label={t.position}
          getOptions={(text) => searchPositions(text, getLanguage())}
          value={vacancy.position}
          onChange={(position) => change({ position })}
        />
        <TextField
          label={t.company}
          value={vacancy.company}
          onChange={(company) => change({ company })}
        />
        <SelectField
          label={t.resume}
          value={vacancy.resumeId}
          onChange={(resumeId) => change({ resumeId })}
        >
          {!resumes.some((resume) => resume.id === vacancy.resumeId) && (
            <option value={vacancy.resumeId}>
              {vacancy.description || resumes.length === 0 ? t.notChosen : t.willPick}
            </option>
          )}
          {resumes.map((resume) => (
            <option key={resume.id} value={resume.id}>
              {getResumeTitle(resume)}
            </option>
          ))}
        </SelectField>
        <SelectField
          label={t.status}
          value={vacancy.status}
          onChange={(status) => change({ status: status as VacancyStatus })}
        >
          {VACANCY_STATUSES.map((status) => (
            <option key={status} value={status}>
              {getStatusLabel(status)}
            </option>
          ))}
        </SelectField>
      </div>
      <TextField
        label={t.link}
        type="url"
        inputMode="url"
        value={vacancy.link}
        onChange={(link) => change({ link })}
      />
    </div>
  );
}
