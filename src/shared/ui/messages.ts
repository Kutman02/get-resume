import { defineMessages } from "@/shared/i18n";

export const uiText = defineMessages({
  ru: {
    close: "Закрыть",
    more: (count: number) => `Ещё ${count}`,
    appLanguage: "Язык приложения",
    month: "Месяц",
    year: "Год",
    monthOf: (label: string) => `${label}, месяц`,
    yearOf: (label: string) => `${label}, год`,
    letters: "Кыргызские буквы",
    letterHint: "Вставить букву. С Shift большая",
    drag: {
      instructions:
        "Нажмите пробел, чтобы взять строку, стрелками передвиньте её, пробелом отпустите. Esc отменяет.",
      role: "перемещаемая строка",
      handle: (label: string) => `Переместить: ${label}`,
      taken: (label: string) => `Взяли: ${label}`,
      place: (place: number, total: number) => `место ${place} из ${total}`,
      cancelled: "Порядок не изменился",
    },
  },
  ky: {
    close: "Жабуу",
    more: (count) => `Дагы ${count}`,
    appLanguage: "Тиркеменин тили",
    month: "Ай",
    year: "Жыл",
    monthOf: (label) => `${label}, айы`,
    yearOf: (label) => `${label}, жылы`,
    letters: "Кыргыз тамгалары",
    letterHint: "Тамганы коюу. Shift менен чоң тамга",
    drag: {
      instructions:
        "Сапты алуу үчүн боштук баскычын басыңыз, жебелер менен жылдырып, кайра боштук баскычы менен коюңуз. Esc жокко чыгарат.",
      role: "жылдырылуучу сап",
      handle: (label) => `Жылдыруу: ${label}`,
      taken: (label) => `Алынды: ${label}`,
      place: (place, total) => `${total} ичинен ${place}-орун`,
      cancelled: "Ирети өзгөргөн жок",
    },
  },
});
