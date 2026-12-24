import { defineMessages } from "@/shared/i18n";
import { plural } from "@/shared/lib/plural";

export const conditionText = defineMessages({
  ru: {
    years: (years: number) => `Опыт от ${plural(years, "года", "лет", "лет")}`,
    ownYears: (duration: string) => `в резюме ${duration}`,
    noDates: "в резюме нет дат работы",
    education: "Высшее образование",
    educationFilled: "образование указано",
    educationEmpty: "раздел пуст",
    language: (name: string) => `${name} язык`,
    languageFilled: "указан",
    languageMissing: "не указан в резюме",
  },
  ky: {
    years: (years) => `${years} жылдан кем эмес тажрыйба`,
    ownYears: (duration) => `резюмеде ${duration}`,
    noDates: "резюмеде иштеген даталар жок",
    education: "Жогорку билим",
    educationFilled: "билими жазылган",
    educationEmpty: "бөлүм бош",
    // «Англисче» → «Англис тили»
    language: (name) => `${name.replace(/ч[аеоө]$/, "")} тили`,
    languageFilled: "жазылган",
    languageMissing: "резюмеде жазылган эмес",
  },
});
