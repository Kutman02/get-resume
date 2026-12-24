import { findPhrase } from "@/features/suggestions";
import { APP_LANGUAGES, type AppLanguage, type Localized } from "@/shared/i18n";
import { toStem } from "@/shared/lib/stem";
import { toWords } from "@/shared/lib/text";

/**
 * Поиск навыка в тексте с учётом окончаний: «работа с кассой» находится в строке «Работать на кассе».
 * Предлоги и слова вроде «умение» не учитываем, порядок слов не важен.
 *
 * Навык из словаря ищем сразу на двух языках: русская вакансия узнаёт кыргызское резюме и наоборот.
 */

const toStemSet = (words: string, language: AppLanguage) =>
  new Set(toWords(words).map((word) => toStem(word, language)));

const STOP_WORDS = new Set(
  toWords(
    "в во с со и на по к ко от до для из за о об под при или не а the of and in to with for " +
      "жана менен боюнча үчүн же эле бар",
  ),
);
/** Сами по себе ничего не говорят о навыке. */
const WEAK: Localized<Set<string>> = {
  ru: toStemSet(
    "работа умение знание опыт навык навыки уверенный пользователь владение ведение проведение microsoft свой своя своё язык базовый",
    "ru",
  ),
  ky: toStemSet(
    "иштөө иш билүү көндүм тажрыйба жакшы мыкты жүргүзүү өткөрүү аткаруу жасоо берүү керек microsoft өз тил тили баштапкы",
    "ky",
  ),
};
/** Слишком общие, чтобы искать только по ним: рядом должно стоять и второе слово навыка. */
const GENERIC: Localized<Set<string>> = {
  ru: toStemSet("документы клиенты команда дети люди группа заказчик родители персонал", "ru"),
  ky: toStemSet("документтер кардарлар команда балдар адамдар топ буйрутмачы кызматкерлер", "ky"),
};

/** Насколько далеко друг от друга могут стоять слова одного навыка. */
const WINDOW = 6;

/** Фразы текста, разложенные на основы слов. На каждом языке основы свои. */
export type TextIndex = Localized<string[][]>;

export function indexText(text: string): TextIndex {
  const phrases = text
    .split(/\n|[.;!?](?=\s|$)/)
    .map(toWords)
    .filter((words) => words.length > 0);
  const stemAll = (language: AppLanguage) =>
    phrases.map((words) => words.map((word) => toStem(word, language)));
  return { ru: stemAll("ru"), ky: stemAll("ky") };
}

const cache = new Map<string, Localized<string[]>>();

/** Значимые слова навыка: «Работа с кассой» → ["касс"]. */
export function getSkillStems(skill: string): Localized<string[]> {
  const cached = cache.get(skill);
  if (cached) return cached;
  const phrase = findPhrase(skill) ?? { ru: skill, ky: skill };
  const stems = { ru: toSkillStems(phrase.ru, "ru"), ky: toSkillStems(phrase.ky, "ky") };
  cache.set(skill, stems);
  return stems;
}

function toSkillStems(skill: string, language: AppLanguage): string[] {
  const all = toWords(skill)
    .filter((word) => !STOP_WORDS.has(word))
    .map((word) => toStem(word, language));
  const significant = all.filter((stem) => !WEAK[language].has(stem));
  const isTooGeneral = significant.every((stem) => GENERIC[language].has(stem));
  return [...new Set(isTooGeneral ? all : significant)];
}

/** Слова на кириллице сравниваем с запасом на суффикс, латинские точно: java это не javascript. */
export function isSameStem(first: string, second: string): boolean {
  if (first === second) return true;
  const isCyrillic = /[а-я]/.test(first) && /[а-я]/.test(second);
  if (!isCyrillic || Math.min(first.length, second.length) < 5) return false;
  return first.startsWith(second) || second.startsWith(first);
}

export function mentionsSkill(index: TextIndex, skill: string): boolean {
  const stems = getSkillStems(skill);
  return APP_LANGUAGES.some((language) => hasStems(index[language], stems[language]));
}

function hasStems(phrases: string[][], [first, ...rest]: string[]): boolean {
  if (first === undefined) return false;
  return phrases.some((phrase) =>
    phrase.some((word, position) => {
      if (!isSameStem(word, first)) return false;
      const nearby = phrase.slice(Math.max(0, position - WINDOW), position + WINDOW + 1);
      return rest.every((stem) => nearby.some((other) => isSameStem(other, stem)));
    }),
  );
}
