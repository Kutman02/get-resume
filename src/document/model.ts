import {
  extraSectionId,
  filledEducation,
  filledExperience,
  filledExtraItems,
  filledLanguages,
  findExtra,
  getBodyOrder,
  isExtraSectionId,
  type DocumentLanguage,
  type Resume,
  type SectionId,
} from "@/entities/resume";
import { formatPeriod, formatUrl, splitLines, toWebHref } from "./format";
import { DOCUMENT_LABELS } from "./labels";
import { createTheme, type DocumentTheme } from "./theme";

/**
 * Резюме, подготовленное к показу: даты отформатированы, пустое убрано, заголовки переведены.
 * Шаблоны знают только эти четыре вида содержимого, поэтому подходят любой профессии.
 */
export interface DocumentEntry {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  link?: { text: string; href?: string };
  lines: string[];
}

export type SectionContent =
  | { kind: "text"; paragraphs: string[] }
  | { kind: "entries"; entries: DocumentEntry[] }
  | { kind: "tags"; tags: string[] }
  | { kind: "pairs"; pairs: { id: string; name: string; value: string }[] };

export type DocumentSection = { id: SectionId; title: string } & SectionContent;

export interface DocumentContact {
  id: "phone" | "email" | "city" | `link:${string}`;
  text: string;
  href?: string;
}

export interface DocumentModel {
  language: DocumentLanguage;
  name: string;
  position: string;
  photo: string | null;
  contacts: DocumentContact[];
  sections: DocumentSection[];
  theme: DocumentTheme;
}

const joinParts = (...parts: string[]) =>
  parts
    .map((part) => part.trim())
    .filter(Boolean)
    .join(", ");

function buildContacts({ contacts }: Resume): DocumentContact[] {
  const phone = contacts.phone.trim();
  const email = contacts.email.trim();
  const all: DocumentContact[] = [
    { id: "phone", text: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    { id: "email", text: email, href: `mailto:${email}` },
    { id: "city", text: contacts.city.trim() },
    ...contacts.links.map((link) => ({
      id: `link:${link.id}` as const,
      text: formatUrl(link.url),
      href: toWebHref(link.url),
    })),
  ];
  return all.filter((contact) => contact.text !== "");
}

function buildContent(resume: Resume, id: SectionId): SectionContent {
  const labels = DOCUMENT_LABELS[resume.design.language];

  if (isExtraSectionId(id)) {
    const extra = findExtra(resume, id);
    return {
      kind: "entries",
      entries: (extra ? filledExtraItems(extra) : []).map((item) => ({
        id: item.id,
        title: item.title.trim(),
        subtitle: item.subtitle.trim(),
        period: item.period.trim(),
        link: item.link.trim()
          ? { text: formatUrl(item.link), href: toWebHref(item.link) }
          : undefined,
        lines: splitLines(item.description),
      })),
    };
  }

  switch (id) {
    case "experience":
      return {
        kind: "entries",
        entries: filledExperience(resume).map((item) => ({
          id: item.id,
          title: item.position.trim() || item.company.trim(),
          subtitle: joinParts(item.position.trim() ? item.company : "", item.city),
          period: formatPeriod(item.start, item.isCurrent ? labels.untilNow : item.end),
          lines: splitLines(item.description),
        })),
      };
    case "education":
      return {
        kind: "entries",
        entries: filledEducation(resume).map((item) => ({
          id: item.id,
          title: item.speciality.trim() || item.institution.trim(),
          subtitle: item.speciality.trim() ? item.institution.trim() : "",
          period: formatPeriod(item.start, item.end),
          lines: [],
        })),
      };
    case "skills":
      return { kind: "tags", tags: resume.skills };
    case "languages":
      return {
        kind: "pairs",
        pairs: filledLanguages(resume).map((item) => ({
          id: item.id,
          name: item.name.trim(),
          value: labels.levels[item.level],
        })),
      };
    default:
      return { kind: "text", paragraphs: splitLines(resume.summary) };
  }
}

function isEmpty(content: SectionContent): boolean {
  switch (content.kind) {
    case "text":
      return content.paragraphs.length === 0;
    case "entries":
      return content.entries.length === 0;
    case "tags":
      return content.tags.length === 0;
    case "pairs":
      return content.pairs.length === 0;
  }
}

function buildSectionTitle(resume: Resume, id: SectionId): string {
  if (id === "contacts") return "";
  if (!isExtraSectionId(id)) return DOCUMENT_LABELS[resume.design.language].sections[id];
  return resume.extras.find((extra) => extraSectionId(extra) === id)?.title.trim() ?? "";
}

export function buildDocument(resume: Resume): DocumentModel {
  return {
    language: resume.design.language,
    name: resume.contacts.fullName.trim(),
    position: resume.contacts.position.trim(),
    photo: resume.contacts.photo,
    contacts: buildContacts(resume),
    sections: getBodyOrder(resume)
      .map((id) => ({ id, title: buildSectionTitle(resume, id), ...buildContent(resume, id) }))
      .filter((section) => !isEmpty(section)),
    theme: createTheme(resume.design),
  };
}
