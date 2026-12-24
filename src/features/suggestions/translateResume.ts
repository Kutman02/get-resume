import type { Resume } from "@/entities/resume";
import type { AppLanguage } from "@/shared/i18n";
import { translatePhrase } from "./phrases";

/**
 * Переводит в резюме всё, что выбрано из подсказок: должности, навыки, обязанности, города, языки.
 * Имена, названия компаний и свой текст человека не меняет.
 */
export function translateResume(resume: Resume, language: AppLanguage): Resume {
  const translate = (text: string) => translatePhrase(text, language);
  const translateLines = (text: string) => text.split("\n").map(translate).join("\n");
  return {
    ...resume,
    contacts: {
      ...resume.contacts,
      position: translate(resume.contacts.position),
      city: translate(resume.contacts.city),
    },
    summary: translate(resume.summary),
    experience: resume.experience.map((item) => ({
      ...item,
      position: translate(item.position),
      city: translate(item.city),
      description: translateLines(item.description),
    })),
    education: resume.education.map((item) => ({ ...item, speciality: translate(item.speciality) })),
    // У двух фраз может быть один перевод, а навыки в списке не повторяются.
    skills: [...new Set(resume.skills.map(translate))],
    languages: resume.languages.map((item) => ({ ...item, name: translate(item.name) })),
    extras: resume.extras.map((extra) => ({ ...extra, title: translate(extra.title) })),
  };
}
