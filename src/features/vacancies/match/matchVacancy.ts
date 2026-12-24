import { renderText, buildDocument } from "@/document";
import type { Resume } from "@/entities/resume";
import type { Vacancy } from "@/entities/vacancy";
import { getSuggestionLanguage } from "@/features/suggestions";
import { checkConditions, type Condition } from "./conditions";
import { findDemandedSkills } from "./findDemandedSkills";
import { indexText, mentionsSkill } from "./textIndex";

export interface Match {
  /** Доля выполненных требований от 0 до 100. null: в тексте не нашлось ничего, что можно сравнить. */
  score: number | null;
  found: string[];
  missing: string[];
  conditions: Condition[];
}

/** Сравнивает резюме с текстом вакансии. Всё считается на устройстве, текст никуда не уходит. */
export function matchVacancy(resume: Resume, vacancy: Vacancy): Match {
  // Навык засчитываем, где бы он ни встретился: в навыках, в описании опыта или в рассказе о себе.
  const resumeIndex = indexText(renderText(buildDocument(resume)).replaceAll(", ", "\n"));
  const demanded = findDemandedSkills(vacancy.description, {
    ownSkills: resume.skills,
    company: vacancy.company,
    language: getSuggestionLanguage(resume.design.language),
  });
  const found = demanded.filter((skill) => mentionsSkill(resumeIndex, skill));
  const missing = demanded.filter((skill) => !found.includes(skill));
  const conditions = checkConditions(resume, vacancy.description);

  const total = demanded.length + conditions.length;
  const met = found.length + conditions.filter((condition) => condition.isMet).length;
  return { score: total > 0 ? Math.round((met / total) * 100) : null, found, missing, conditions };
}
