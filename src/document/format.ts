/** "2021-03" → "03.2021", "2021" → "2021" */
const formatYearMonth = (value: string): string => value.split("-").reverse().join(".");

export function formatPeriod(start: string, end: string): string {
  const from = formatYearMonth(start);
  const to = /^\d/.test(end) ? formatYearMonth(end) : end;
  return from === to ? from : [from, to].filter(Boolean).join(" – ");
}

/** Абзац длиннее этого делим по предложениям, чтобы любой кусок помещался на страницу. */
const MAX_PARAGRAPH = 900;

/** Каждая непустая строка становится отдельным пунктом; маркеры, вставленные из Word, убираем. */
export function splitLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/^\s*[-–—•*·]\s+/, "").trim())
    .filter(Boolean)
    .flatMap(splitLongParagraph);
}

function splitLongParagraph(text: string): string[] {
  const parts: string[] = [];
  let rest = text;
  while (rest.length > MAX_PARAGRAPH) {
    const chunk = rest.slice(0, MAX_PARAGRAPH);
    const sentenceEnd = Math.max(chunk.lastIndexOf(". "), chunk.lastIndexOf("; ")) + 1;
    const end = sentenceEnd || chunk.lastIndexOf(" ") + 1 || MAX_PARAGRAPH;
    parts.push(rest.slice(0, end).trim());
    rest = rest.slice(end).trim();
  }
  return [...parts, rest];
}

/** Адрес для показа на листе: без https:// и хвостового слэша. */
export const formatUrl = (url: string): string =>
  url.trim().replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");

/** Адрес для перехода. Пропускаем только обычные веб-ссылки. */
export function toWebHref(url: string): string | undefined {
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  // Любая другая схема (javascript:, data:) ссылкой не становится.
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed)) return undefined;
  return `https://${trimmed}`;
}
