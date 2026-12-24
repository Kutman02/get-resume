import {
  filledEducation,
  filledLanguages,
  formatMonths,
  getTotalMonths,
  type Resume,
} from "@/entities/resume";
import type { Phrase } from "@/features/suggestions";
import { getLanguage } from "@/shared/i18n";
import { normalize } from "@/shared/lib/text";
import { conditionText } from "./messages";
import { findLanguages, isSameLanguage } from "./languages";

/** Требование вакансии, которое не похоже на навык: стаж, образование, язык. */
export type Condition = { isMet: boolean } & (
  | { kind: "years"; years: number; ownMonths: number }
  | { kind: "education" }
  | { kind: "language"; language: Phrase }
);

/** «Опыт от 3 лет», «3+ years», «3 жылдан кем эмес тажрыйба», «тажрыйбасы 3 жылдан». */
const YEARS_PATTERNS = [
  /(?:опыт|стаж)[^.\n]{0,40}?(\d{1,2})(?:\s*[-–—]\s*\d{1,2})?[-\s]*(?:х|ех|и)?\s*(?:лет|год)/,
  /(\d{1,2})\+?\s*years?/,
  /(\d{1,2})(?:\s*[-–—]\s*\d{1,2})?\s*жыл[^.\n]{0,30}?(?:тажрыйба|стаж)/,
  /(?:тажрыйба|стаж)[^.\n]{0,30}?(\d{1,2})(?:\s*[-–—]\s*\d{1,2})?\s*жыл/,
];

const HIGHER_EDUCATION =
  /высш[а-я]*\s+(?:[а-я]+\s+){0,2}образован|жогорку\s+(?:[а-я]+\s+){0,2}билим|higher education|degree/;

export function checkConditions(resume: Resume, description: string): Condition[] {
  const text = normalize(description);
  const conditions: Condition[] = [];

  const years = Number(YEARS_PATTERNS.map((pattern) => text.match(pattern)?.[1]).find(Boolean) ?? 0);
  if (years > 0) {
    const ownMonths = getTotalMonths(resume);
    conditions.push({ kind: "years", years, ownMonths, isMet: ownMonths >= years * 12 });
  }

  if (HIGHER_EDUCATION.test(text)) {
    conditions.push({ kind: "education", isMet: filledEducation(resume).length > 0 });
  }

  for (const language of findLanguages(description)) {
    const isMet = filledLanguages(resume).some(({ name }) => isSameLanguage(name, language));
    conditions.push({ kind: "language", language, isMet });
  }
  return conditions;
}

/** Условие словами: чего просят и что сейчас в резюме. */
export function describeCondition(condition: Condition): { label: string; note: string } {
  const t = conditionText();
  const { isMet } = condition;
  switch (condition.kind) {
    case "years":
      return {
        label: t.years(condition.years),
        note: condition.ownMonths > 0 ? t.ownYears(formatMonths(condition.ownMonths)) : t.noDates,
      };
    case "education":
      return { label: t.education, note: isMet ? t.educationFilled : t.educationEmpty };
    case "language":
      return {
        label: t.language(condition.language[getLanguage()]),
        note: isMet ? t.languageFilled : t.languageMissing,
      };
  }
}
