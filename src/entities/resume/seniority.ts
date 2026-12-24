import { resumeText } from "./messages";
import type { ExperienceItem, Resume } from "./types";

/** Стаж: сколько человек проработал в одном месте и всего. */

/** Номер месяца от начала эры: с такими числами удобно считать разницу. Без месяца берём январь. */
function toMonthIndex(value: string): number | null {
  const [year, month] = value.split("-").map(Number);
  return year ? year * 12 + ((month ?? 1) - 1) : null;
}

const currentMonth = (now: Date) => now.getFullYear() * 12 + now.getMonth();

type Period = [from: number, to: number];

function toPeriod(item: ExperienceItem, now: Date): Period | null {
  const from = toMonthIndex(item.start);
  const to = item.isCurrent ? currentMonth(now) : toMonthIndex(item.end);
  return from === null || to === null || to < from ? null : [from, to];
}

export function getItemMonths(item: ExperienceItem, now = new Date()): number {
  const period = toPeriod(item, now);
  return period ? period[1] - period[0] : 0;
}

/** Общий стаж в месяцах. Две работы в одно время считаются один раз. */
export function getTotalMonths(resume: Resume, now = new Date()): number {
  const periods = resume.experience
    .map((item) => toPeriod(item, now))
    .filter((period) => period !== null)
    .sort((a, b) => a[0] - b[0]);
  let total = 0;
  let coveredTo = -Infinity;
  for (const [from, to] of periods) {
    total += Math.max(0, to - Math.max(from, coveredTo));
    coveredTo = Math.max(coveredTo, to);
  }
  return total;
}

/** 27 → «2 года 3 мес.» или «2 жыл 3 ай» */
export function formatMonths(months: number): string {
  const t = resumeText();
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years > 0 && t.years(years), rest > 0 && t.months(rest)].filter(Boolean).join(" ");
}

/** Новые места работы сверху. Текущая работа всегда первая, записи без дат в конце. */
export function sortExperience(items: ExperienceItem[]): ExperienceItem[] {
  const weight = (item: ExperienceItem): [number, number] => [
    item.isCurrent ? Infinity : (toMonthIndex(item.end) ?? toMonthIndex(item.start) ?? -Infinity),
    toMonthIndex(item.start) ?? -Infinity,
  ];
  return items.toSorted((a, b) => {
    const [endA, startA] = weight(a);
    const [endB, startB] = weight(b);
    // Бесконечности сравниваем, а не вычитаем: Infinity - Infinity это NaN.
    if (endA !== endB) return endA > endB ? -1 : 1;
    return startA === startB ? 0 : startA > startB ? -1 : 1;
  });
}
