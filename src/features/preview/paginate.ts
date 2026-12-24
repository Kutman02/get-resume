import { PAGE } from "@/document";

const PX_PER_PT = 96 / 72;
export const SHEET_WIDTH = PAGE.width * PX_PER_PT;
export const SHEET_HEIGHT = PAGE.height * PX_PER_PT;
/** Просвет между страницами в предпросмотре. */
export const PAGE_GAP = 24;

const STRIDE = SHEET_HEIGHT + PAGE_GAP;

/**
 * Раскладывает содержимое по страницам так же, как это сделает PDF:
 * блок, который не помещается целиком, переезжает на следующую страницу.
 * Возвращает количество страниц.
 */
export function paginate(sheet: HTMLElement, marginYPt: number): number {
  const marginY = marginYPt * PX_PER_PT;
  const blocks = sheet.querySelectorAll<HTMLElement>("[data-keep]");
  blocks.forEach((block) => block.style.removeProperty("margin-top"));

  const origin = sheet.getBoundingClientRect();
  const scale = origin.width / SHEET_WIDTH || 1;
  let lastPage = 0;

  for (const block of blocks) {
    const rect = block.getBoundingClientRect();
    const top = (rect.top - origin.top) / scale;
    const height = rect.height / scale;
    let page = Math.floor(top / STRIDE);
    const pageBottom = page * STRIDE + SHEET_HEIGHT - marginY;
    if (top + height > pageBottom + 0.5) {
      page += 1;
      block.style.marginTop = `${page * STRIDE + marginY - top}px`;
    }
    lastPage = Math.max(lastPage, page);
  }
  return lastPage + 1;
}
