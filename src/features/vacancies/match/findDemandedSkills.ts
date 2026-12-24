import { ALL_SKILLS } from "@/features/suggestions";
import { APP_LANGUAGES, type AppLanguage, type Localized } from "@/shared/i18n";
import { normalize } from "@/shared/lib/text";
import { isLanguageSkill } from "./languages";
import { getSkillStems, indexText, isSameStem, mentionsSkill } from "./textIndex";

const MAX_TERMS = 12;

/** Сокращения, которые встречаются в любой вакансии и навыками не являются. */
const NOT_SKILLS = new Set(["hr", "it", "cv", "ok", "gmail", "whatsapp", "email", "e-mail", "online", "www"]);

/** Входят ли все слова одного навыка в другой хотя бы на одном языке. */
const covers = (wide: Localized<string[]>, narrow: Localized<string[]>) =>
  APP_LANGUAGES.some(
    (language) =>
      narrow[language].length > 0 &&
      narrow[language].every((stem) => wide[language].some((other) => isSameStem(other, stem))),
  );

interface Options {
  ownSkills: string[];
  company: string;
  /** На каком языке назвать навыки из словаря. */
  language: AppLanguage;
}

/** Какие навыки просит вакансия: по словарю приложения, навыкам человека и названиям программ в тексте. */
export function findDemandedSkills(
  text: string,
  { ownSkills, company, language }: Options,
): string[] {
  const index = indexText(text);
  const known = ALL_SKILLS.map((skill) => skill[language]);
  const candidates = [...new Set([...ownSkills, ...known])].filter(
    (skill) => !isLanguageSkill(skill) && mentionsSkill(index, skill),
  );

  // «Microsoft Excel» и «Excel» это одно и то же. Оставляем более точное название.
  const accepted: string[] = [];
  for (const skill of candidates.toSorted(
    (a, b) => getSkillStems(b)[language].length - getSkillStems(a)[language].length,
  )) {
    const stems = getSkillStems(skill);
    if (!accepted.some((other) => covers(getSkillStems(other), stems))) accepted.push(skill);
  }

  const terms = findLatinTerms(text, company).filter((term) => {
    const stems = getSkillStems(term);
    return !accepted.some((skill) => covers(getSkillStems(skill), stems));
  });
  return [...accepted, ...terms.slice(0, MAX_TERMS)];
}

/** Названия программ и технологий, которых нет в словаре: «SAP», «Bitrix24», «C++». */
function findLatinTerms(text: string, company: string): string[] {
  const clean = text.replace(/\S+@\S+|https?:\/\/\S+|\S+\.(?:kg|com|ru|kz|org|net)\b/gi, " ");
  const latinShare = (clean.match(/[a-z]/gi)?.length ?? 0) / Math.max(1, clean.match(/\p{L}/gu)?.length ?? 1);
  // В английском тексте с большой буквы пишут и обычные слова, поэтому там хватит словаря.
  if (latinShare > 0.5) return [];
  const companyWords = new Set(normalize(company).split(/[^\p{L}\d]+/u));
  const found = clean.match(/(?<![\p{L}\d])[A-Z][A-Za-z\d]*(?:[+#.]+[A-Za-z\d]*)*/gu) ?? [];
  const terms = found
    .map((term) => term.replace(/\.+$/, ""))
    .filter((term) => {
      const key = term.toLowerCase();
      return term.length > 1 && !NOT_SKILLS.has(key) && !companyWords.has(key) && !/^[A-C][12]$/.test(term);
    });
  return [...new Set(terms)];
}
