/** Публичный вход: как резюме выглядит на листе. PDF и Word подключаются отдельно, см. renderers. */
export { installDocumentFonts } from "./fonts";
export { DOCUMENT_LABELS } from "./labels";
export { documentText } from "./messages";
export { buildDocument, type DocumentModel } from "./model";
export { DocumentProvider } from "./DocumentContext";
export { domRenderer } from "./renderers/dom";
export { measureOffscreen } from "./renderers/offscreen";
export { PAGE_GAP, paginate, SHEET_HEIGHT, SHEET_WIDTH } from "./renderers/paginate";
export { SheetStateProvider } from "./renderers/sheetState";
export { renderText } from "./renderers/text";
export { TEMPLATES } from "./templates";
export { ACCENTS, getAccentColor, PAGE } from "./theme";
