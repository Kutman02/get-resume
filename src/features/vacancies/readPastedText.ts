import type { Vacancy } from "@/entities/vacancy";

const TITLE_MAX = 80;
/** Форма компании должна быть отдельным словом: «ЭКГ» и «КГМА» это не «КГ». */
const COMPANY_PATTERN =
  /(?<![\p{L}\d])(?:ОсОО|ОАО|ЗАО|ООО|АО|ИП|ЧП|КГ|ЖЧК|ААК|ЖАК)(?![\p{L}\d])\s*[«"“]?[^»"”\n,.;()]{2,50}[»"”]?/u;

/** Название в кавычках в первой строке: «Су-шеф в ресторан «Нават»». */
const QUOTED_PATTERN = /[«"“]([^»"”]{2,50})[»"”]/;

/** «Требуется: повар» → «повар». */
const BEFORE_POSITION =
  /^(?:вакансия|должность|требуется|ищем|приглашаем|в поиске|кызмат(?: орду)?|жумушка чакырабыз|жумушка алабыз|издейбиз)\s*[:—–-]?\s*/i;
/** Всё, что после должности: место, город, условия. «Специалист в области закупок» не режем. */
const AFTER_POSITION = /\s*(?:[,(|]|\s[–—-]\s|\sво?\s(?!области|сфере)|\sг\.).*$/;

/** По-кыргызски место стоит впереди, а «нужен» в конце: «Кафеге ашпозчу керек». */
const KY_NEEDED =
  /\s+(?:керек|талап кылынат|изделүүдө|издейбиз|алабыз|чакырабыз|жумушка (?:алынат|алабыз|чакырабыз|керек))(?=\s|[.!,]|$).*$/i;
const KY_PLACE = /^(?:\S+\s+)*?\S{2,}(?:га|ге|го|гө|ка|ке|ко|кө|на|не|но|нө)\s+(?=\S)/i;

function readPosition(firstLine: string): string {
  const line = firstLine.replace(BEFORE_POSITION, "");
  const title = KY_NEEDED.test(line)
    ? line.replace(KY_NEEDED, "").replace(KY_PLACE, "")
    : line.replace(AFTER_POSITION, "");
  return title.replace(/[.:!]+$/, "").trim();
}

/** Догадывается о должности и компании по вставленному тексту. Заполненное человеком не трогает. */
export function readPastedText(vacancy: Vacancy, description: string): Vacancy {
  const [firstLine = ""] = description.split("\n").map((line) => line.trim()).filter(Boolean);
  const title = readPosition(firstLine);
  const company = (
    description.match(COMPANY_PATTERN)?.[0] ??
    firstLine.match(QUOTED_PATTERN)?.[1] ??
    ""
  ).trim();
  const isTitle = title.length > 0 && title.length <= TITLE_MAX;
  return {
    ...vacancy,
    description,
    position: vacancy.position || (isTitle ? title.charAt(0).toUpperCase() + title.slice(1) : ""),
    company: vacancy.company || company,
  };
}
