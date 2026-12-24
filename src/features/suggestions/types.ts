import type { Localized } from "@/shared/i18n";

/** Подсказки для одной сферы. Ничего не ограничивают: человек может написать любую должность. */
export interface Profession extends Localized<ProfessionTexts> {
  id: string;
  /** Начала слов на любом языке, по которым сфера узнаётся из должности. */
  keywords: string[];
  /** Общие слова («менеджер», «разработчик»): учитываются, только если точных совпадений нет. */
  broadKeywords: string[];
}

/**
 * Всё, что приложение предлагает написать в резюме.
 * Должности, навыки и обязанности на двух языках идут в одном порядке: по нему работает перевод.
 */
export interface ProfessionTexts {
  label: string;
  /** Частые названия должностей: появляются, пока человек вводит свою. */
  positions: string[];
  skills: string[];
  /** Готовые строки для описания опыта. */
  duties: string[];
  summary: string;
  /** Примеры для серого образца на листе. */
  workplace: string;
  speciality: string;
}

/** Отрасль: группа сфер на стартовом экране. */
export interface Industry {
  id: string;
  label: Localized<string>;
  professions: Profession[];
}
