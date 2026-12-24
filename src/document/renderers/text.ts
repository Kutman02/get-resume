import type { DocumentModel, DocumentSection } from "../model";

/** Резюме простым текстом: чтобы вставить в форму на сайте вакансий или в сообщение. */
export function renderText(model: DocumentModel): string {
  const header = [model.name, model.position, ...model.contacts.map((contact) => contact.text)];
  const sections = model.sections.map((section) =>
    [section.title, renderContent(section)].filter(Boolean).join("\n"),
  );
  return [header.filter(Boolean).join("\n"), ...sections].join("\n\n");
}

function renderContent(section: DocumentSection): string {
  switch (section.kind) {
    case "text":
      return section.paragraphs.join("\n");
    case "tags":
      return section.tags.join(", ");
    case "pairs":
      return section.pairs.map((pair) => `${pair.name}: ${pair.value}`).join("\n");
    case "entries":
      return section.entries
        .map((entry) =>
          [
            [entry.title, entry.subtitle].filter(Boolean).join(", "),
            entry.period,
            entry.link?.text ?? "",
            ...entry.lines.map((line) => (entry.lines.length > 1 ? `- ${line}` : line)),
          ]
            .filter(Boolean)
            .join("\n"),
        )
        .join("\n\n");
  }
}
