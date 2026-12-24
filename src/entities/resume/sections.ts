import type { ExtraSection, ExtraSectionId, FixedSectionId, Resume, SectionId } from "./types";

/** Разделы под шапкой. Контакты всегда сверху, поэтому в порядке не участвуют. */
const BODY_SECTIONS: Exclude<FixedSectionId, "contacts">[] = [
  "summary",
  "experience",
  "education",
  "skills",
  "languages",
];

const SECTION_TITLES: Record<FixedSectionId, string> = {
  contacts: "Контакты",
  summary: "О себе",
  experience: "Опыт работы",
  education: "Образование",
  skills: "Навыки",
  languages: "Языки",
};

export const extraSectionId = (extra: Pick<ExtraSection, "id">): ExtraSectionId =>
  `extra:${extra.id}`;

export const isExtraSectionId = (id: string): id is ExtraSectionId => id.startsWith("extra:");

export function findExtra(resume: Resume, id: SectionId): ExtraSection | undefined {
  return resume.extras.find((extra) => extraSectionId(extra) === id);
}

/** Порядок разделов без повторов и «мёртвых» ссылок; новые разделы попадают в конец. */
export function getBodyOrder(resume: Resume): SectionId[] {
  const known: SectionId[] = [...BODY_SECTIONS, ...resume.extras.map(extraSectionId)];
  const saved = resume.order.filter((id): id is SectionId => known.includes(id as SectionId));
  return [...new Set([...saved, ...known])];
}

export function getSectionIds(resume: Resume): SectionId[] {
  return ["contacts", ...getBodyOrder(resume)];
}

export function getSectionTitle(resume: Resume, id: SectionId): string {
  if (isExtraSectionId(id)) return findExtra(resume, id)?.title.trim() || "Свой раздел";
  return SECTION_TITLES[id];
}

const hasText = (...values: string[]) => values.some((value) => value.trim() !== "");

/** Записи, в которых есть хоть что-то. Пустые заготовки на лист не попадают. */
export const filledExperience = (resume: Resume) =>
  resume.experience.filter((item) => hasText(item.position, item.company, item.description));
export const filledEducation = (resume: Resume) =>
  resume.education.filter((item) => hasText(item.institution, item.speciality));
export const filledLanguages = (resume: Resume) =>
  resume.languages.filter((item) => hasText(item.name));
export const filledExtraItems = (extra: ExtraSection) =>
  extra.items.filter((item) => hasText(item.title, item.subtitle, item.description, item.link));

/** Сколько всего заполнено в разделе. Ноль означает, что раздел пуст. */
export function countSectionEntries(resume: Resume, id: SectionId): number {
  if (isExtraSectionId(id)) {
    const extra = findExtra(resume, id);
    return extra ? filledExtraItems(extra).length : 0;
  }
  switch (id) {
    case "contacts": {
      const { fullName, position, phone, email } = resume.contacts;
      return hasText(fullName) && hasText(phone, email) && hasText(position) ? 1 : 0;
    }
    case "summary":
      return hasText(resume.summary) ? 1 : 0;
    case "experience":
      return filledExperience(resume).length;
    case "education":
      return filledEducation(resume).length;
    case "skills":
      return resume.skills.length;
    case "languages":
      return filledLanguages(resume).length;
  }
}

export function getResumeTitle(resume: Resume): string {
  return (
    resume.name.trim() ||
    resume.contacts.position.trim() ||
    resume.contacts.fullName.trim() ||
    "Без названия"
  );
}

/** Без чего работодатель не сможет связаться с человеком. Слова отвечают на вопрос «укажите что?». */
export function getMissingEssentials(resume: Resume): string[] {
  const { fullName, phone, email } = resume.contacts;
  const missing: string[] = [];
  if (!hasText(fullName)) missing.push("имя");
  if (!hasText(phone, email)) missing.push("телефон или почту");
  return missing;
}
