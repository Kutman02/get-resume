import type { AppLanguage, Localized } from "@/shared/i18n";
import { normalize } from "@/shared/lib/text";
import { CITIES, LANGUAGES, SECTION_NAMES } from "./places";
import { PROFESSIONS } from "./professions";
import type { Profession } from "./types";

/** Готовая фраза на обоих языках: должность, навык, обязанность, город. */
export type Phrase = Localized<string>;

/** Ставит рядом одинаковые места русского и кыргызского списков. */
const pairUp = ({ ru, ky }: Profession, list: "positions" | "skills" | "duties"): Phrase[] =>
  ru[list].map((text, index) => ({ ru: text, ky: ky[list][index] ?? text }));

const uniqueBy = (phrases: Phrase[]): Phrase[] => [
  ...new Map(phrases.map((phrase) => [phrase.ru, phrase])).values(),
];

export const ALL_POSITIONS = uniqueBy(PROFESSIONS.flatMap((item) => pairUp(item, "positions")));
export const ALL_SKILLS = uniqueBy(PROFESSIONS.flatMap((item) => pairUp(item, "skills")));

const SUMMARIES = PROFESSIONS.map(({ ru, ky }) => ({ ru: ru.summary, ky: ky.summary }));

const toKey = (text: string) => normalize(text.trim());

const dictionary = new Map<string, Phrase>();
for (const phrase of [
  ...ALL_POSITIONS,
  ...ALL_SKILLS,
  ...PROFESSIONS.flatMap((item) => pairUp(item, "duties")),
  ...PROFESSIONS.map(({ ru, ky }) => ({ ru: ru.speciality, ky: ky.speciality })),
  ...SUMMARIES,
  ...CITIES,
  ...LANGUAGES,
  ...SECTION_NAMES,
]) {
  for (const text of [phrase.ru, phrase.ky]) {
    if (!dictionary.has(toKey(text))) dictionary.set(toKey(text), phrase);
  }
}

export const findPhrase = (text: string): Phrase | undefined => dictionary.get(toKey(text));

/** Переводит фразу, которую приложение само предлагает. Написанное человеком возвращает как есть. */
export const translatePhrase = (text: string, language: AppLanguage): string =>
  findPhrase(text)?.[language] ?? text;

const sampleSummaries = new Set(SUMMARIES.flatMap(({ ru, ky }) => [ru, ky]));

/** Остался ли в «О себе» нетронутый пример: в нём чужие годы опыта. */
export const isSampleSummary = (summary: string): boolean => sampleSummaries.has(summary.trim());
