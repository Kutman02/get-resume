import type { Profession, ProfessionTexts } from "./types";

/**
 * Короткая запись профессии: списки пишем через запятую, обязанности с новой строки.
 * Так файлы с профессиями легко читать и дополнять, не зная TypeScript.
 */
interface ShortTexts {
  label: string;
  positions: string;
  skills: string;
  duties: string;
  summary: string;
  workplace: string;
  speciality: string;
}

interface ShortProfession {
  id: string;
  keywords: string;
  broadKeywords?: string;
  ru: ShortTexts;
  /** Те же должности, навыки и обязанности, что в ru, и в том же порядке. */
  ky: ShortTexts;
}

const split = (text: string, separator: string) =>
  text
    .split(separator)
    .map((item) => item.replace(/\s+/g, " ").trim())
    .filter(Boolean);

const readTexts = (texts: ShortTexts): ProfessionTexts => ({
  ...texts,
  positions: split(texts.positions, ","),
  skills: split(texts.skills, ","),
  duties: split(texts.duties, "\n"),
});

export const defineProfession = ({
  id,
  keywords,
  broadKeywords = "",
  ru,
  ky,
}: ShortProfession): Profession => ({
  id,
  keywords: split(keywords, ","),
  broadKeywords: split(broadKeywords, ","),
  ru: readTexts(ru),
  ky: readTexts(ky),
});
