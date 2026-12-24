import { PAGE } from "../theme";

const PX_PER_PT = 96 / 72;
export const SHEET_WIDTH = PAGE.width * PX_PER_PT;
export const SHEET_HEIGHT = PAGE.height * PX_PER_PT;
/** Просвет между страницами в предпросмотре. */
export const PAGE_GAP = 24;

const STRIDE = SHEET_HEIGHT + PAGE_GAP;
/** Браузер округляет размеры, поэтому совсем крошечный выход за край не считаем. */
const ROUNDING = 0.5;
/** Запас, с которым PDF повторяет разбивку: высота строк в нём отличается на доли пункта. */
const PDF_SLACK = 2 * PX_PER_PT;

export interface Pagination {
  pageCount: number;
  /** Нижнее поле для PDF в пунктах, при котором страницы закончатся там же, где на экране. */
  pdfMarginBottom: number;
}

/**
 * Раскладывает содержимое по страницам: блок, который не помещается целиком,
 * переезжает на следующую. PDF повторяет эту разбивку.
 */
export function paginate(sheet: HTMLElement, marginYPt: number): Pagination {
  const marginY = marginYPt * PX_PER_PT;
  const limit = SHEET_HEIGHT - marginY;
  const blocks = sheet.querySelectorAll<HTMLElement>("[data-keep]");
  blocks.forEach((block) => block.style.removeProperty("margin-top"));

  const origin = sheet.getBoundingClientRect();
  const scale = origin.width / SHEET_WIDTH || 1;
  let lastPage = 0;
  let lowestKept = 0;
  let highestMoved = Infinity;

  for (const block of blocks) {
    const rect = block.getBoundingClientRect();
    const top = (rect.top - origin.top) / scale;
    let page = Math.floor(top / STRIDE);
    const bottom = top + rect.height / scale - page * STRIDE;
    if (bottom > limit + ROUNDING) {
      highestMoved = Math.min(highestMoved, bottom);
      page += 1;
      block.style.marginTop = `${page * STRIDE + marginY - top}px`;
    } else {
      lowestKept = Math.max(lowestKept, bottom);
    }
    lastPage = Math.max(lastPage, page);
  }

  const pdfLimit = chooseLimit(limit, lowestKept, highestMoved);
  return { pageCount: lastPage + 1, pdfMarginBottom: (SHEET_HEIGHT - pdfLimit) / PX_PER_PT };
}

/** Граница между последним оставшимся и первым переехавшим блоком, по возможности обычная. */
function chooseLimit(limit: number, kept: number, moved: number): number {
  const min = kept + PDF_SLACK;
  const max = moved - PDF_SLACK;
  return min > max ? (kept + moved) / 2 : Math.min(Math.max(limit, min), max);
}
