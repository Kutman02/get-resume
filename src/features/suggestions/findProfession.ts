import { PROFESSIONS, universal } from "./professions";
import type { Profession } from "./types";

/**
 * Узнаёт сферу по должности. Сначала ищем точные слова, затем общие:
 * «менеджер по продажам» это продажи, а просто «менеджер» это управление.
 */
export function findProfession(position: string): Profession {
  const query = normalize(position);
  return (
    findBest(query, (profession) => profession.keywords) ??
    findBest(query, (profession) => profession.broadKeywords ?? []) ??
    universal
  );
}

const normalize = (text: string) => text.toLowerCase().replaceAll("ё", "е");

/** Побеждает самое длинное совпадение: оно точнее описывает должность. */
function findBest(
  query: string,
  getKeywords: (profession: Profession) => string[],
): Profession | undefined {
  let best: Profession | undefined;
  let bestLength = 0;
  for (const profession of PROFESSIONS) {
    for (const keyword of getKeywords(profession)) {
      if (keyword.length > bestLength && startsWord(query, normalize(keyword))) {
        best = profession;
        bestLength = keyword.length;
      }
    }
  }
  return best;
}

/** Совпадение считаем только с начала слова, чтобы «hr» не находился внутри «chrome». */
function startsWord(query: string, keyword: string): boolean {
  let index = query.indexOf(keyword);
  while (index !== -1) {
    if (index === 0 || !/[\p{L}\d]/u.test(query.charAt(index - 1))) return true;
    index = query.indexOf(keyword, index + 1);
  }
  return false;
}
