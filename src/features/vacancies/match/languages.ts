import { findPhrase, LANGUAGES, type Phrase } from "@/features/suggestions";
import { normalize } from "@/shared/lib/text";

/** Узнаёт языки в тексте вакансии и в резюме, на каком бы из двух языков их ни написали. */

/** «Английский» → «английск», «Англисче» → «англис». */
const toBase = (name: string) => normalize(name).slice(0, -2);

const BASES = LANGUAGES.map((language) => ({
  language,
  ru: toBase(language.ru),
  // За «кыргыз» должно идти окончание или другое слово: «Кыргызстан» это не язык.
  ky: new RegExp(`(?<!\\p{L})${toBase(language.ky)}(?:ч[аео])?(?!\\p{L})`, "u"),
}));

/** «Русская кухня» это не язык: ищем только во фразах, где речь о языках. */
const ABOUT_LANGUAGES =
  /язык|владе|знани|свободн|разговорн|language|fluent|(?<!\p{L})(?:тил|суйло)/u;

const mentions = (text: string, { ru, ky }: (typeof BASES)[number]) =>
  text.includes(ru) || ky.test(text);

export function findLanguages(description: string): Phrase[] {
  const phrases = normalize(description)
    .split(/[\n.;]/)
    .filter((phrase) => ABOUT_LANGUAGES.test(phrase))
    .join("\n");
  return BASES.filter((base) => mentions(phrases, base)).map(({ language }) => language);
}

/** Тот ли это язык: «Русский», «Орусча» и «Орус тили» одно и то же. */
export function isSameLanguage(name: string, language: Phrase): boolean {
  const base = BASES.find((item) => item.language === language);
  return base !== undefined && mentions(normalize(name), base);
}

/** Знание языка проверяем отдельно от навыков, см. conditions.ts. */
export function isLanguageSkill(skill: string): boolean {
  const text = normalize(findPhrase(skill)?.ru ?? skill);
  return BASES.some((base) => mentions(text, base));
}
