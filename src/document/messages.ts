import { defineMessages } from "@/shared/i18n";

/** Названия вариантов оформления. Слова на самом листе лежат отдельно, в labels.ts. */
export const documentText = defineMessages({
  ru: {
    templates: {
      strict: "Строгий",
      classic: "По центру",
      dense: "Плотный",
      margin: "С полями",
      timeline: "Лента дат",
      sidebar: "Две колонки",
      rail: "Цветная колонка",
      banner: "С шапкой",
    },
    accents: {
      petrol: "Морская волна",
      ocean: "Синий",
      navy: "Тёмно-синий",
      violet: "Фиолетовый",
      burgundy: "Бордовый",
      rust: "Кирпичный",
      olive: "Оливковый",
      forest: "Зелёный",
      graphite: "Графит",
    },
    fonts: { sans: "Обычный", serif: "С засечками", condensed: "Узкий" },
    densities: { compact: "Компактно", normal: "Обычно", spacious: "Свободно" },
  },
  ky: {
    templates: {
      strict: "Расмий",
      classic: "Ортодо",
      dense: "Тыгыз",
      margin: "Кең четтүү",
      timeline: "Даталар сызыгы",
      sidebar: "Эки тилке",
      rail: "Түстүү тилке",
      banner: "Түстүү баш",
    },
    accents: {
      petrol: "Деңиз түсү",
      ocean: "Көк",
      navy: "Кочкул көк",
      violet: "Сыя көк",
      burgundy: "Кочкул кызыл",
      rust: "Кыш түсү",
      olive: "Зайтун түсү",
      forest: "Жашыл",
      graphite: "Графит",
    },
    fonts: { sans: "Кадимки", serif: "Классикалык", condensed: "Кууш" },
    densities: { compact: "Тыгыз", normal: "Орточо", spacious: "Кенен" },
  },
});
