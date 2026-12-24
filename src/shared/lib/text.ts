/** Разбор текста на слова: нужен для подсказок, поиска и сравнения резюме с вакансией. */

const LETTER_TWINS: Record<string, string> = { ё: "е", ө: "о", ү: "у", ң: "н" };

/**
 * Приводит текст к виду, в котором его удобно сравнивать. Кыргызские ө, ү, ң сводим к о, у, н:
 * на многих клавиатурах их нет, и люди пишут «омур» вместо «өмүр». Длину текста не меняет.
 */
export const normalize = (text: string): string =>
  text.toLowerCase().replace(/[ёөүң]/g, (letter) => LETTER_TWINS[letter] ?? letter);

/** «Европейская кухня» → «европейская кухня» для середины фразы. «iOS», «SQL» и «1С» не меняет. */
export const toMidSentence = (text: string): string =>
  /^[А-ЯЁӨҮҢ][а-яёөүң]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** Слова вместе с техническими знаками: "c#", "c++", "node.js", "1с". */
export const toWords = (text: string): string[] =>
  normalize(text).match(/[\p{L}\d][\p{L}\d+#.]*[\p{L}\d+#]|[\p{L}\d]/gu) ?? [];

/** Есть ли в тексте слово, которое начинается с запроса: «прод» находит «Менеджер по продажам». */
export function hasWordStartingWith(text: string, query: string): boolean {
  const haystack = normalize(text);
  let index = haystack.indexOf(query);
  while (index !== -1) {
    if (index === 0 || !/[\p{L}\d]/u.test(haystack.charAt(index - 1))) return true;
    index = haystack.indexOf(query, index + 1);
  }
  return false;
}
