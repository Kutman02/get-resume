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
import { findProfession } from "@/features/suggestions";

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

const EXAMPLE_CONTACTS = {
  fullName: "Имя Фамилия",
  phone: "+996 555 123 456",
  email: "name@mail.com",
  city: "Бишкек",
};

export function withExamples(resume: Resume, activeSection?: string): ResumeWithExamples {
  const profession = findProfession(resume.contacts.position);
  const examples = new Set<string>();
  const result: Resume = { ...resume, contacts: { ...resume.contacts } };

  const isPending = (id: SectionId) => id === activeSection || !resume.visited.includes(id);

  if (isPending("contacts")) {
    const { contacts } = result;
    if (!contacts.fullName.trim()) {
      contacts.fullName = EXAMPLE_CONTACTS.fullName;
      examples.add("name");
    }
    if (!contacts.position.trim()) {
      contacts.position = "Желаемая должность";
      examples.add("position");
    }
    for (const field of ["phone", "email", "city"] as const) {
      if (contacts[field].trim()) continue;
      contacts[field] = EXAMPLE_CONTACTS[field];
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
            position: resume.contacts.position.trim() || "Должность",
            company: profession.workplace,
            city: EXAMPLE_CONTACTS.city,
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
            institution: "Учебное заведение",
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
          { ...createLanguage("Кыргызский"), level: "native" },
          { ...createLanguage("Русский"), level: "fluent" },
        ];
        break;
      default:
        result.extras = result.extras.map((extra) =>
          extraSectionId(extra) === id
            ? { ...extra, items: [{ ...createExtraItem(), title: "Название", period: "2025" }] }
            : extra,
        );
    }
  }

  return { resume: result, examples };
}
