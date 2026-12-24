import { expect, it } from "vitest";
import { contrast } from "@/shared/lib/color";
import { formatPeriod, splitLines, toWebHref } from "./format";
import { createTheme } from "./theme";

it("пишет период", () => {
  expect(formatPeriod("2021-03", "2022")).toBe("03.2021 – 2022");
  expect(formatPeriod("2021", "2021")).toBe("2021");
  expect(formatPeriod("", "2022")).toBe("2022");
});

it("убирает маркеры, вставленные из Word, и пустые строки", () => {
  expect(splitLines("• Первая\n\n- Вторая")).toEqual(["Первая", "Вторая"]);
});

it("делает ссылкой только веб-адреса", () => {
  expect(toWebHref("github.com/name")).toBe("https://github.com/name");
  expect(toWebHref("javascript:alert(1)")).toBeUndefined();
});

it("текст читается при любом выбранном цвете", () => {
  for (const accent of ["#ffe14d", "#ffffff", "#000000", "#66ccff", "petrol", "rust"]) {
    const theme = createTheme({
      template: "rail",
      accent,
      font: "sans",
      density: "normal",
      language: "ru",
    });
    expect(contrast(theme.accentText, theme.tint)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(theme.onAccent, theme.accent)).toBeGreaterThanOrEqual(4.5);
  }
});
