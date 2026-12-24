/** Публичный вход: как резюме выглядит на листе. PDF подключается отдельно, см. renderers/pdf.tsx. */
export { installDocumentFonts } from "./fonts";
export { DOCUMENT_LABELS } from "./labels";
export { buildDocument, type DocumentModel } from "./model";
export { DocumentProvider } from "./DocumentContext";
export { domRenderer } from "./renderers/dom";
export { SheetStateProvider } from "./renderers/sheetState";
export { TEMPLATES } from "./templates";
export { ACCENTS, DENSITIES, FONTS, PAGE } from "./theme";
