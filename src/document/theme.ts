import type { AccentId, DensityId, Design, FontId } from "@/entities/resume";

/** Цвета, шрифты и размеры на листе. Размеры в пунктах (1 pt = 1/72 дюйма). */
export const PAGE = { width: 595.28, height: 841.89 } as const;

interface Accent {
  label: string;
  color: string;
  /** Светлый оттенок для фона боковой колонки. */
  tint: string;
}

export const ACCENTS: Record<AccentId, Accent> = {
  petrol: { label: "Морская волна", color: "#0b5563", tint: "#e7f0f1" },
  navy: { label: "Тёмно-синий", color: "#1f3f77", tint: "#e9eef6" },
  forest: { label: "Зелёный", color: "#2c5e3b", tint: "#e9f1eb" },
  burgundy: { label: "Бордовый", color: "#7c1f3f", tint: "#f6eaee" },
  rust: { label: "Кирпичный", color: "#96431c", tint: "#f7ede7" },
  graphite: { label: "Графит", color: "#2f363a", tint: "#eceeef" },
};

export const FONTS: Record<FontId, { label: string; family: string }> = {
  sans: { label: "Обычный", family: "Resume Sans" },
  serif: { label: "С засечками", family: "Resume Serif" },
  condensed: { label: "Узкий", family: "Resume Condensed" },
};

export const DENSITIES: Record<DensityId, { label: string; fontSize: number; spacing: number }> = {
  compact: { label: "Компактно", fontSize: 8.8, spacing: 0.82 },
  normal: { label: "Обычно", fontSize: 9.6, spacing: 1 },
  spacious: { label: "Свободно", fontSize: 10.4, spacing: 1.2 },
};

export interface DocumentTheme {
  accent: string;
  tint: string;
  ink: string;
  muted: string;
  line: string;
  fontFamily: string;
  lineHeight: number;
  /** Размер шрифта относительно основного текста: size(1) это обычный текст. */
  size: (ratio: number) => number;
  /** Отступ с учётом выбранной плотности. */
  space: (points: number) => number;
}

export function createTheme(design: Design): DocumentTheme {
  const accent = ACCENTS[design.accent];
  const density = DENSITIES[design.density];
  const round = (value: number) => Math.round(value * 100) / 100;
  return {
    accent: accent.color,
    tint: accent.tint,
    ink: "#1b2529",
    muted: "#55636a",
    line: "#cdd6d9",
    fontFamily: FONTS[design.font].family,
    lineHeight: 1.42,
    size: (ratio) => round(density.fontSize * ratio),
    space: (points) => round(points * density.spacing),
  };
}
