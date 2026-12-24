import {
  BorderStyle,
  Document,
  ExternalHyperlink,
  HorizontalPositionAlign,
  HorizontalPositionRelativeFrom,
  ImageRun,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
  TextWrappingSide,
  TextWrappingType,
  VerticalPositionRelativeFrom,
  type IParagraphOptions,
  type IRunOptions,
  type ParagraphChild,
} from "docx";
import type { FontId } from "@/entities/resume";
import { DOCUMENT_LABELS } from "../labels";
import type { DocumentEntry, DocumentModel, DocumentSection } from "../model";
import type { DocumentTheme } from "../theme";

/**
 * Собирает файл Word. Оформление намеренно простое, в одну колонку: такой файл просят,
 * чтобы править текст или загрузить на сайт. Подключается через import(), см. features/export.
 */

/** Шрифты, которые есть на любом компьютере с Word. */
const WORD_FONTS: Record<FontId, string> = {
  sans: "Arial",
  serif: "Times New Roman",
  condensed: "Arial Narrow",
};

/** Размеры в twip: 1/20 пункта. */
const TWIP = 20;
const PAGE_WIDTH = 11906;
const PAGE_HEIGHT = 16838;
const MARGIN = 50 * TWIP;
const PHOTO_PX = 96;
/** Просвет между фото и текстом в EMU: 0,3 см. */
const PHOTO_GAP = 108000;

const color = (hex: string) => hex.slice(1);

export async function renderWord(model: DocumentModel, font: FontId): Promise<Blob> {
  const { theme } = model;
  const document = new Document({
    title: [model.name, model.position].filter(Boolean).join(", "),
    creator: model.name,
    styles: {
      default: {
        document: {
          run: {
            font: WORD_FONTS[font],
            size: halfPoints(theme, 1),
            color: color(theme.ink),
            language: { value: DOCUMENT_LABELS[model.language].locale },
          },
          paragraph: { spacing: { line: 264 } },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
            margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
          },
        },
        children: [
          ...renderHeader(model),
          ...model.sections.flatMap((section) => renderSection(section, theme)),
        ],
      },
    ],
  });
  return Packer.toBlob(document);
}

/** Word измеряет шрифт в половинах пункта. */
const halfPoints = (theme: DocumentTheme, ratio: number) => Math.round(theme.size(ratio) * 2);

const spacing = (before: number, after = 0): IParagraphOptions["spacing"] => ({
  before: before * TWIP,
  after: after * TWIP,
  line: 264,
});

function link(text: string, href: string | undefined, run: IRunOptions = {}): ParagraphChild {
  const child = new TextRun({ ...run, text });
  return href ? new ExternalHyperlink({ link: href, children: [child] }) : child;
}

function renderHeader({ name, position, photo, contacts, theme }: DocumentModel): Paragraph[] {
  const contactRuns = contacts.flatMap((contact, index) => [
    ...(index > 0 ? [new TextRun("    ")] : []),
    link(contact.text, contact.href),
  ]);
  return [
    new Paragraph({
      children: [
        ...(photo ? [renderPhoto(photo)] : []),
        new TextRun({ text: name, bold: true, size: halfPoints(theme, 2.4) }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({ text: position, size: halfPoints(theme, 1.3), color: color(theme.accentText) }),
      ],
    }),
    new Paragraph({ spacing: spacing(4), children: contactRuns }),
  ];
}

/** Фото прижато к правому полю, текст шапки обтекает его слева. */
function renderPhoto(dataUrl: string): ImageRun {
  const [meta = "", base64 = ""] = dataUrl.split(",");
  return new ImageRun({
    type: meta.includes("png") ? "png" : "jpg",
    data: Uint8Array.from(atob(base64), (char) => char.charCodeAt(0)),
    transformation: { width: PHOTO_PX, height: PHOTO_PX },
    floating: {
      horizontalPosition: {
        relative: HorizontalPositionRelativeFrom.MARGIN,
        align: HorizontalPositionAlign.RIGHT,
      },
      verticalPosition: { relative: VerticalPositionRelativeFrom.PARAGRAPH, offset: 0 },
      wrap: { type: TextWrappingType.SQUARE, side: TextWrappingSide.LEFT },
      margins: { left: PHOTO_GAP },
    },
  });
}

function renderSection(section: DocumentSection, theme: DocumentTheme): Paragraph[] {
  const heading = new Paragraph({
    heading: "Heading2",
    keepNext: true,
    spacing: spacing(14, 5),
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, space: 2, color: color(theme.line) },
    },
    children: [
      new TextRun({
        text: section.title,
        bold: true,
        size: halfPoints(theme, 1.2),
        color: color(theme.accentText),
      }),
    ],
  });
  return [heading, ...renderContent(section, theme)];
}

function renderContent(section: DocumentSection, theme: DocumentTheme): Paragraph[] {
  switch (section.kind) {
    case "text":
      return section.paragraphs.map((text) => new Paragraph({ text, spacing: spacing(0, 3) }));
    case "tags":
      return [new Paragraph({ text: section.tags.join(", ") })];
    case "pairs":
      return section.pairs.map(
        (pair) =>
          new Paragraph({
            children: [
              new TextRun(`${pair.name}: `),
              new TextRun({ text: pair.value, color: color(theme.muted) }),
            ],
          }),
      );
    case "entries":
      return section.entries.flatMap((entry, index) => renderEntry(entry, index > 0, theme));
  }
}

function renderEntry(entry: DocumentEntry, hasGap: boolean, theme: DocumentTheme): Paragraph[] {
  const muted = { color: color(theme.muted) };
  const isList = entry.lines.length > 1;
  return [
    new Paragraph({
      keepNext: entry.lines.length > 0 || entry.subtitle !== "",
      spacing: spacing(hasGap ? 9 : 0),
      // Даты стоят у правого поля, как на листе.
      tabStops: [{ type: TabStopType.RIGHT, position: PAGE_WIDTH - 2 * MARGIN }],
      children: [
        new TextRun({ text: entry.title, bold: true }),
        ...(entry.period ? [new TextRun({ text: `\t${entry.period}`, ...muted })] : []),
      ],
    }),
    ...(entry.subtitle
      ? [new Paragraph({ children: [new TextRun({ text: entry.subtitle, ...muted })] })]
      : []),
    ...(entry.link
      ? [
          new Paragraph({
            children: [
              link(entry.link.text, entry.link.href, { color: color(theme.accentText) }),
            ],
          }),
        ]
      : []),
    ...entry.lines.map((text) => new Paragraph({ text, bullet: isList ? { level: 0 } : undefined })),
  ];
}
