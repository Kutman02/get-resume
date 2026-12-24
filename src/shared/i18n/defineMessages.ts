import { getLanguage } from "./language";

/**
 * Тексты интерфейса на двух языках. Лежат в messages.ts рядом с экраном, который их показывает.
 * Забытый или лишний перевод не пройдёт проверку типов: ключи у языков обязаны совпадать.
 *
 *   export const libraryText = defineMessages({
 *     ru: { title: "Мои резюме" },
 *     ky: { title: "Менин резюмелерим" },
 *   });
 *
 * В компоненте: const t = libraryText(); затем {t.title}. Вызывать нужно при отрисовке,
 * а не один раз в начале файла: иначе текст не сменится вместе с языком.
 */
export function defineMessages<T extends object>(texts: { ru: T; ky: NoInfer<T> }): () => T {
  return () => texts[getLanguage()];
}
