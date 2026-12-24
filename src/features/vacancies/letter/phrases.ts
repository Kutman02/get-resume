import type { DocumentLanguage } from "@/entities/resume";
import { plural } from "@/shared/lib/plural";

/** Фразы письма. Построены так, чтобы не зависеть от пола и от склонения имён и названий. */
interface LetterPhrases {
  greeting: string;
  name: (name: string) => string;
  subject: (position: string, company: string) => string;
  years: (years: number) => string;
  lastPlace: (place: string) => string;
  skills: (skills: string) => string;
  closing: string;
  contacts: (contacts: string) => string;
  regards: string;
}

export const LETTER_PHRASES: Record<DocumentLanguage, LetterPhrases> = {
  ru: {
    greeting: "Здравствуйте!",
    name: (name) => `Меня зовут ${name}.`,
    subject: (position, company) =>
      ["Пишу по поводу вакансии", position && `«${position}»`, company && `(${company})`]
        .filter(Boolean)
        .join(" ") + ".",
    years: (years) => `Мой опыт работы: ${plural(years, "год", "года", "лет")}.`,
    lastPlace: (place) => `Последнее место: ${place}.`,
    skills: (skills) => `Из того, что вам нужно, у меня есть: ${skills}.`,
    closing: "Резюме прилагаю, на вопросы отвечу по телефону или на встрече.",
    contacts: (contacts) => `Со мной можно связаться: ${contacts}.`,
    regards: "С уважением,",
  },
  ky: {
    greeting: "Саламатсызбы!",
    name: (name) => `Менин атым ${name}.`,
    subject: (position, company) =>
      ["Вакансия боюнча жазып жатам", [position && `«${position}»`, company].filter(Boolean).join(", ")]
        .filter(Boolean)
        .join(": ") + ".",
    years: (years) => `Иш тажрыйбам: ${years} жыл.`,
    lastPlace: (place) => `Акыркы иш ордум: ${place}.`,
    skills: (skills) => `Сиздерге керектүү көндүмдөрүм: ${skills}.`,
    closing: "Резюмемди тиркеп жатам, суроолоруңуздарга телефон аркылуу же жолугушууда жооп берем.",
    contacts: (contacts) => `Байланыш: ${contacts}.`,
    regards: "Урматтоо менен,",
  },
  en: {
    greeting: "Hello,",
    name: (name) => `My name is ${name}.`,
    subject: (position, company) =>
      ["I am writing about", position ? `the ${position} position` : "your vacancy", company && `at ${company}`]
        .filter(Boolean)
        .join(" ") + ".",
    years: (years) => `I have ${years} ${years === 1 ? "year" : "years"} of work experience.`,
    lastPlace: (place) => `My most recent role: ${place}.`,
    skills: (skills) => `Relevant skills I can bring: ${skills}.`,
    closing: "My resume is attached, and I would be glad to answer your questions in a call or an interview.",
    contacts: (contacts) => `You can reach me at ${contacts}.`,
    regards: "Best regards,",
  },
};
