import { defineMessages } from "./defineMessages";

/** Даты пишем сами: не каждый браузер знает кыргызские названия месяцев. */
const dateText = defineMessages({
  ru: {
    months: [
      "январь", "февраль", "март", "апрель", "май", "июнь",
      "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь",
    ],
    shortMonths: [
      "янв.", "февр.", "мар.", "апр.", "мая", "июн.",
      "июл.", "авг.", "сент.", "окт.", "нояб.", "дек.",
    ],
    date: (day: number, month: string) => `${day} ${month}`,
  },
  ky: {
    months: [
      "январь", "февраль", "март", "апрель", "май", "июнь",
      "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь",
    ],
    shortMonths: [
      "янв.", "фев.", "март", "апр.", "май", "июнь",
      "июль", "авг.", "сен.", "окт.", "ноя.", "дек.",
    ],
    date: (day, month) => `${day}-${month}`,
  },
});

export const getMonthNames = (): string[] => dateText().months;

/** "2026-12-24T…" → «24 дек.» или «24-дек.» */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  const { shortMonths, date: format } = dateText();
  return format(date.getDate(), shortMonths[date.getMonth()] ?? "");
}
