import type { AccentId, DensityId, Design, FontId } from "@/entities/resume";
import { contrast, darkenUntilReadable, mix } from "@/shared/lib/color";

const PAPER = "#ffffff";
const INK = "#1b2529";

/** Цвета, шрифты и размеры на листе. Размеры в пунктах (1 pt = 1/72 дюйма). */
export const PAGE = { width: 595.28, height: 841.89 } as const;

/** Названия цветов, шрифтов и размеров: messages.ts. */
export const ACCENTS: Record<AccentId, string> = {
  petrol: "#0b5563",
  ocean: "#0f5e9c",
  navy: "#1f3f77",
  violet: "#4b3a86",
  burgundy: "#7c1f3f",
  rust: "#96431c",
  olive: "#5b5d17",
  forest: "#2c5e3b",
  graphite: "#2f363a",
};

/** "navy" → "#1f3f77", а свой цвет возвращает как есть. */
export const getAccentColor = (accent: string): string =>
  accent in ACCENTS ? ACCENTS[accent as AccentId] : accent;

export const FONTS: Record<FontId, string> = {
  sans: "Resume Sans",
  serif: "Resume Serif",
  condensed: "Resume Condensed",
};

export const DENSITIES: Record<DensityId, { fontSize: number; spacing: number }> = {
  compact: { fontSize: 8.8, spacing: 0.82 },
  normal: { fontSize: 9.6, spacing: 1 },
  spacious: { fontSize: 10.4, spacing: 1.2 },
};

export interface DocumentTheme {
  /** Цвет заливки: полоса, колонка. */
  accent: string;
  /** Тот же цвет для текста: при необходимости темнее, чтобы читался на белом. */
  accentText: string;
  /** Цвет текста поверх заливки. */
  onAccent: string;
  /** Светлый оттенок для фона. */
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
  const accent = getAccentColor(design.accent);
  const tint = mix(accent, PAPER, 0.1);
  const density = DENSITIES[design.density];
  const round = (value: number) => Math.round(value * 100) / 100;
  return {
    accent,
    accentText: darkenUntilReadable(accent, tint),
    onAccent: contrast(PAPER, accent) >= contrast(INK, accent) ? PAPER : INK,
    tint,
    ink: INK,
    muted: "#55636a",
    line: "#cdd6d9",
    fontFamily: FONTS[design.font],
    lineHeight: 1.42,
    size: (ratio) => round(density.fontSize * ratio),
    space: (points) => round(points * density.spacing),
  };
}
