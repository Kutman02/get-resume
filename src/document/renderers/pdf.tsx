import { Document, Font, Image, Link, Page, pdf, Text as PdfText, View } from "@react-pdf/renderer";
import { DocumentProvider } from "../DocumentContext";
import { FONT_FILES } from "../fonts";
import { DOCUMENT_LABELS } from "../labels";
import type { DocumentModel } from "../model";
import type { Renderer } from "../primitives";
import type { Template } from "../templates";
import { readLineBreaks, type LineBreaks } from "./lineBreaks";
import { measureOffscreen } from "./offscreen";
import { paginate } from "./paginate";

/**
 * Собирает PDF. Файл тяжёлый (внутри модуль PDF), поэтому его подключают
 * только через import() в момент скачивания, см. features/export.
 */
for (const { family, weight, src } of FONT_FILES) {
  Font.register({ family, src, fontWeight: weight });
}

// Переносы уже расставлены в lineBreaks.ts, сам модуль PDF слова не делит.
Font.registerHyphenationCallback((word) => [word]);

const createPdfRenderer = (breakLines: LineBreaks): Renderer => ({
  Box: ({ style, keepTogether, children }) => (
    <View style={{ borderBottomStyle: "solid", borderLeftStyle: "solid", ...style }} wrap={!keepTogether}>
      {children}
    </View>
  ),

  Text: ({ style = {}, href, children }) =>
    href ? (
      <Link src={href} style={{ ...style, textDecoration: "none" }}>
        {breakLines(children)}
      </Link>
    ) : (
      <PdfText style={{ ...style }}>{breakLines(children)}</PdfText>
    ),

  Photo: ({ src, size, radius }) => (
    <Image
      src={src}
      style={{ width: size, height: size, borderRadius: radius, objectFit: "cover" }}
    />
  ),

  Backdrop: ({ color, left, width }) => (
    <View
      fixed
      style={{ position: "absolute", top: 0, bottom: 0, left, width, backgroundColor: color }}
    />
  ),
});

export async function renderPdf(model: DocumentModel, template: Template): Promise<Blob> {
  const { Component, marginY } = template;
  const { breakLines, pdfMarginBottom } = await measureOffscreen(model, template, (sheet) => ({
    breakLines: readLineBreaks(sheet),
    ...paginate(sheet, marginY),
  }));
  const renderer = createPdfRenderer(breakLines);
  return pdf(
    <Document
      title={[model.name, model.position].filter(Boolean).join(", ")}
      author={model.name}
      language={DOCUMENT_LABELS[model.language].locale}
    >
      <Page
        size="A4"
        style={{
          paddingTop: marginY,
          paddingBottom: pdfMarginBottom,
          fontFamily: model.theme.fontFamily,
          backgroundColor: "#ffffff",
        }}
      >
        <DocumentProvider value={{ renderer, theme: model.theme }}>
          <Component model={model} />
        </DocumentProvider>
      </Page>
    </Document>,
  ).toBlob();
}
