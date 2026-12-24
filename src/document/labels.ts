import type { DocumentLanguage, FixedSectionId, LanguageLevel } from "@/entities/resume";

/** Слова, которые приложение само пишет на листе. Язык выбирается в «Оформлении». */
interface DocumentLabels {
  name: string;
  sections: Record<Exclude<FixedSectionId, "contacts">, string>;
  untilNow: string;
  levels: Record<LanguageLevel, string>;
}

export const DOCUMENT_LABELS: Record<DocumentLanguage, DocumentLabels> = {
  ru: {
    name: "Русский",
    sections: {
      summary: "О себе",
      experience: "Опыт работы",
      education: "Образование",
      skills: "Навыки",
      languages: "Языки",
    },
    untilNow: "по настоящее время",
    levels: {
      beginner: "начальный",
      intermediate: "средний",
      upper: "выше среднего",
      fluent: "свободный",
      native: "родной",
    },
  },
  ky: {
    name: "Кыргызча",
    sections: {
      summary: "Өзүм жөнүндө",
      experience: "Иш тажрыйбасы",
      education: "Билими",
      skills: "Көндүмдөр",
      languages: "Тилдер",
    },
    untilNow: "азыркыга чейин",
    levels: {
      beginner: "баштапкы",
      intermediate: "орто",
      upper: "ортодон жогору",
      fluent: "эркин",
      native: "эне тили",
    },
  },
  en: {
    name: "English",
    sections: {
      summary: "Summary",
      experience: "Work experience",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
    },
    untilNow: "present",
    levels: {
      beginner: "beginner",
      intermediate: "intermediate",
      upper: "upper intermediate",
      fluent: "fluent",
      native: "native",
    },
  },
};
