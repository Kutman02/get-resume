import { defineMessages } from "@/shared/i18n";
import { plural } from "@/shared/lib/plural";

/** Названия, которые видны в приложении. Заголовки на самом листе: document/labels.ts. */
export const resumeText = defineMessages({
  ru: {
    sections: {
      contacts: "Контакты",
      summary: "О себе",
      experience: "Опыт работы",
      education: "Образование",
      skills: "Навыки",
      languages: "Языки",
    },
    ownSection: "Свой раздел",
    untitled: "Без названия",
    years: (count: number) => plural(count, "год", "года", "лет"),
    months: (count: number) => `${count} мес.`,
  },
  ky: {
    sections: {
      contacts: "Байланыш",
      summary: "Өзүм жөнүндө",
      experience: "Иш тажрыйбасы",
      education: "Билими",
      skills: "Көндүмдөр",
      languages: "Тилдер",
    },
    ownSection: "Өз бөлүмүңүз",
    untitled: "Аталышы жок",
    years: (count) => `${count} жыл`,
    months: (count) => `${count} ай`,
  },
});
