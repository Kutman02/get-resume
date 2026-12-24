import {
  countSectionEntries,
  createEducation,
  createExperience,
  createExtraItem,
  createLanguage,
  extraSectionId,
  getSectionIds,
  type Resume,
  type SectionId,
} from "@/entities/resume";
import { findProfession, getSuggestionLanguage } from "@/features/suggestions";
import { EXAMPLE_REACH, EXAMPLE_TEXTS } from "./exampleTexts";

/**
 * Пустые места листа заполняем бледным примером под должность человека:
 * сразу видно, что и куда писать. В PDF пример не попадает.
 *
 * Пример исчезает, когда раздел заполнен или когда человек открыл его и ушёл дальше.
 */
export interface ResumeWithExamples {
  resume: Resume;
  /** Поля шапки и разделы, где сейчас показан пример. */
  examples: Set<string>;
}

export function withExamples(resume: Resume, activeSection?: string): ResumeWithExamples {
  const language = getSuggestionLanguage(resume.design.language);
  const profession = findProfession(resume.contacts.position)[language];
  const texts = EXAMPLE_TEXTS[language];
  const examples = new Set<string>();
  const result: Resume = { ...resume, contacts: { ...resume.contacts } };

  const isPending = (id: SectionId) => id === activeSection || !resume.visited.includes(id);

  if (isPending("contacts")) {
    const { contacts } = result;
    if (!contacts.fullName.trim()) {
      contacts.fullName = texts.fullName;
      examples.add("name");
    }
    if (!contacts.position.trim()) {
      contacts.position = texts.position;
      examples.add("position");
    }
    const reach = { ...EXAMPLE_REACH, city: texts.city };
    for (const field of ["phone", "email", "city"] as const) {
      if (contacts[field].trim()) continue;
      contacts[field] = reach[field];
      examples.add(field);
    }
  }

  for (const id of getSectionIds(resume)) {
    if (id === "contacts" || !isPending(id) || countSectionEntries(resume, id) > 0) continue;
    examples.add(id);
    switch (id) {
      case "summary":
        result.summary = profession.summary;
        break;
      case "experience":
        result.experience = [
          {
            ...createExperience(),
            position: resume.contacts.position.trim() || texts.job,
            company: profession.workplace,
            city: texts.city,
            start: "2022-03",
            isCurrent: true,
            description: profession.duties.slice(0, 4).join("\n"),
          },
        ];
        break;
      case "education":
        result.education = [
          {
            ...createEducation(),
            institution: texts.school,
            speciality: profession.speciality,
            start: "2016",
            end: "2020",
          },
        ];
        break;
      case "skills":
        result.skills = profession.skills.slice(0, 8);
        break;
      case "languages":
        result.languages = [
          { ...createLanguage(texts.languages.native), level: "native" },
          { ...createLanguage(texts.languages.fluent), level: "fluent" },
        ];
        break;
      default:
        result.extras = result.extras.map((extra) =>
          extraSectionId(extra) === id
            ? { ...extra, items: [{ ...createExtraItem(), title: texts.entry, period: "2025" }] }
            : extra,
        );
    }
  }

  return { resume: result, examples };
}
