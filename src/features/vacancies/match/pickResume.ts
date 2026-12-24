import type { Resume } from "@/entities/resume";
import type { Vacancy } from "@/entities/vacancy";
import { findProfession } from "@/features/suggestions";
import { matchVacancy } from "./matchVacancy";

const SAME_FIELD_BONUS = 10;

/** Резюме, с которым лучше откликнуться: больше совпадений, та же сфера, а при равенстве самое свежее. */
export function pickResume(resumes: readonly Resume[], vacancy: Vacancy): Resume | undefined {
  const field = findProfession(vacancy.position).id;
  const [best] = resumes
    .map((resume) => {
      const isSameField = findProfession(resume.contacts.position).id === field;
      const score = matchVacancy(resume, vacancy).score ?? 0;
      return { resume, rating: score + (isSameField ? SAME_FIELD_BONUS : 0) };
    })
    .sort(
      (a, b) => b.rating - a.rating || b.resume.updatedAt.localeCompare(a.resume.updatedAt),
    );
  return best?.resume;
}
