import condensedRegular from "@expo-google-fonts/fira-sans-condensed/400Regular/FiraSansCondensed_400Regular.ttf?url";
import condensedBold from "@expo-google-fonts/fira-sans-condensed/700Bold/FiraSansCondensed_700Bold.ttf?url";
import sansRegular from "@expo-google-fonts/golos-text/400Regular/GolosText_400Regular.ttf?url";
import sansBold from "@expo-google-fonts/golos-text/700Bold/GolosText_700Bold.ttf?url";
import serifRegular from "@expo-google-fonts/pt-serif/400Regular/PTSerif_400Regular.ttf?url";
import serifBold from "@expo-google-fonts/pt-serif/700Bold/PTSerif_700Bold.ttf?url";
import { FONTS } from "./theme";

/**
 * Файлы шрифтов для листа. Экран и PDF берут одни и те же файлы, поэтому строки совпадают.
 * Нужен именно TTF: модуль PDF не читает woff2. Пакеты @expo-google-fonts используем только
 * как источник полных TTF; во всех трёх шрифтах есть русские и кыргызские буквы (Ң, Ө, Ү).
 */
export const FONT_FILES = [
  { family: FONTS.sans.family, weight: 400, src: sansRegular },
  { family: FONTS.sans.family, weight: 700, src: sansBold },
  { family: FONTS.serif.family, weight: 400, src: serifRegular },
  { family: FONTS.serif.family, weight: 700, src: serifBold },
  { family: FONTS.condensed.family, weight: 400, src: condensedRegular },
  { family: FONTS.condensed.family, weight: 700, src: condensedBold },
] as const;

/** Подключает шрифты к странице. Браузер скачает только те, что реально показаны. */
export function installDocumentFonts(): void {
  const style = document.createElement("style");
  style.textContent = FONT_FILES.map(
    ({ family, weight, src }) =>
      `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url("${src}") format("truetype")}`,
  ).join("\n");
  document.head.append(style);
}
