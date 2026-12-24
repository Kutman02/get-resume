import { filledExperience, getTotalMonths, type DocumentLanguage, type Resume } from "@/entities/resume";
import type { Vacancy } from "@/entities/vacancy";
import { isSampleSummary, translatePhrase } from "@/features/suggestions";
import { toMidSentence } from "@/shared/lib/text";
import type { Match } from "../match/matchVacancy";
import { LETTER_PHRASES } from "./phrases";

export interface LetterOptions {
  language: DocumentLanguage;
  isShort: boolean;
}

const MAX_SKILLS = 5;

/** Складывает сопроводительное письмо из резюме и вакансии. Пустые места просто пропускает. */
export function composeLetter(
  resume: Resume,
  vacancy: Vacancy,
  match: Match,
  { language, isShort }: LetterOptions,
): string {
  const phrases = LETTER_PHRASES[language];
  // Навыки и должности из подсказок пишем на языке письма. Для английского словаря нет.
  const translate = (text = "") =>
    language === "en" ? text.trim() : translatePhrase(text.trim(), language);
  const { fullName, phone, email } = resume.contacts;
  const name = fullName.trim();
  const position = vacancy.position.trim() || resume.contacts.position.trim();
  const years = Math.floor(getTotalMonths(resume) / 12);
  const [lastJob] = filledExperience(resume);
  const lastPlace = [translate(lastJob?.position), lastJob?.company.trim()].filter(Boolean).join(", ");
  const skills = (match.found.length > 0 ? match.found : resume.skills)
    .slice(0, MAX_SKILLS)
    .map((skill) => toMidSentence(translate(skill)))
    .join(", ");
  const summary = resume.summary.trim();
  // Нетронутый пример из подсказок в письмо не берём: там могут быть чужие годы опыта.
  const isOwnSummary = !isSampleSummary(resume.summary);
  const contacts = [phone.trim(), email.trim()].filter(Boolean).join(", ");

  const opening = [name && phrases.name(name), phrases.subject(position, vacancy.company.trim())];
  const experience = [years > 0 && phrases.years(years), !isShort && lastPlace && phrases.lastPlace(lastPlace)];
  const paragraphs = [
    phrases.greeting,
    opening,
    experience,
    [skills && phrases.skills(skills)],
    !isShort && isOwnSummary && summary,
    [phrases.closing, contacts && phrases.contacts(contacts)],
    `${phrases.regards}\n${name}`.trim(),
  ];

  return paragraphs
    .map((paragraph) =>
      Array.isArray(paragraph) ? paragraph.filter(Boolean).join(" ") : paragraph || "",
    )
    .filter(Boolean)
    .join("\n\n");
}
