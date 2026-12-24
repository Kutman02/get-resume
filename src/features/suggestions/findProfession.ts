import { hasWordStartingWith, normalize } from "@/shared/lib/text";
import { PROFESSIONS, universal } from "./professions";
import type { Profession } from "./types";

/**
 * Узнаёт сферу по должности на русском, кыргызском или английском. Сначала сверяемся со списком должностей, затем ищем
 * точные слова, затем общие: «менеджер по продажам» это продажи, а просто «менеджер» это управление.
 */
export function findProfession(position: string): Profession {
  const name = normalize(position.trim());
  return (
    PROFESSIONS.find(({ ru, ky }) =>
      [...ru.positions, ...ky.positions].some((item) => normalize(item) === name),
    ) ??
    findBest(position, (profession) => profession.keywords) ??
    findBest(position, (profession) => profession.broadKeywords) ??
    universal
  );
}

/** Побеждает самое длинное совпадение: оно точнее описывает должность. */
function findBest(
  position: string,
  getKeywords: (profession: Profession) => string[],
): Profession | undefined {
  let best: Profession | undefined;
  let bestLength = 0;
  for (const profession of PROFESSIONS) {
    for (const keyword of getKeywords(profession)) {
      if (keyword.length > bestLength && hasWordStartingWith(position, normalize(keyword))) {
        best = profession;
        bestLength = keyword.length;
      }
    }
  }
  return best;
}
