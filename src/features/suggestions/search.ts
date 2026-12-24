import type { AppLanguage } from "@/shared/i18n";
import { hasWordStartingWith, normalize } from "@/shared/lib/text";
import { ALL_POSITIONS, ALL_SKILLS, type Phrase } from "./phrases";
import { CITIES, LANGUAGES } from "./places";

const LIMIT = 7;

/**
 * Ищет по началу любого слова. Сверху то, что начинается с запроса целиком.
 * Если на нужном языке ничего нет, ищет на другом: по слову «повар» найдётся «Ашпозчу».
 */
const createSearch =
  (phrases: Phrase[], minLength: number) =>
  (text: string, language: AppLanguage): string[] => {
    const query = normalize(text.trim());
    if (query.length < minLength) return [];
    const searchIn = (source: AppLanguage) =>
      phrases
        .filter((phrase) => hasWordStartingWith(phrase[source], query))
        .sort(
          (a, b) =>
            Number(!normalize(a[source]).startsWith(query)) -
            Number(!normalize(b[source]).startsWith(query)),
        )
        .map((phrase) => phrase[language]);

    const found = searchIn(language);
    const options = found.length > 0 ? found : searchIn(language === "ru" ? "ky" : "ru");
    return [...new Set(options)].filter((option) => normalize(option) !== query).slice(0, LIMIT);
  };

export const searchPositions = createSearch(ALL_POSITIONS, 2);
export const searchSkills = createSearch(ALL_SKILLS, 2);
export const searchCities = createSearch(CITIES, 1);
export const searchLanguages = createSearch(LANGUAGES, 1);
