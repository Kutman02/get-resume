/** Работа с цветом "#rrggbb": нужна, чтобы любой выбранный цвет оставался читаемым на листе. */

type Rgb = [number, number, number];

const toRgb = (hex: string): Rgb => {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const toHex = (rgb: number[]): string =>
  `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;

/** Смешивает два цвета: share это доля первого. */
export function mix(first: string, second: string, share: number): string {
  const other = toRgb(second);
  return toHex(toRgb(first).map((channel, index) => channel * share + (other[index] ?? 0) * (1 - share)));
}

function luminance(hex: string): number {
  const [red, green, blue] = toRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }) as Rgb;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** Контраст двух цветов по WCAG: от 1 до 21. Для текста нужно не меньше 4,5. */
export function contrast(first: string, second: string): number {
  const [light = 0, dark = 0] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

/** Затемняет цвет ровно настолько, чтобы он читался на фоне. */
export function darkenUntilReadable(color: string, background: string, target = 4.5): string {
  let result = color;
  for (let step = 0; step < 20 && contrast(result, background) < target; step += 1) {
    result = mix(result, "#000000", 0.9);
  }
  return result;
}
