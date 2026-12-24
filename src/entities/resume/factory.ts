import { nanoid } from "nanoid";
import { resumeSchema } from "./schema";
import type {
  ContactLink,
  DocumentLanguage,
  EducationItem,
  ExperienceItem,
  ExtraItem,
  ExtraSection,
  LanguageItem,
  Resume,
} from "./types";

const newId = () => nanoid(8);

/**
 * Новое резюме. Все значения по умолчанию берутся из схемы.
 * person: резюме, из которого взять имя, контакты и фото, чтобы не вводить их снова.
 */
export function createResume(
  position = "",
  language: DocumentLanguage = "ru",
  person?: Resume,
): Resume {
  return resumeSchema.parse({
    contacts: { ...person?.contacts, position: position.trim() },
    design: { ...person?.design, language },
  });
}

/** Копия с новым id: и для «Дублировать», и для загрузки из файла. */
export function cloneResume(source: Resume, name: string): Resume {
  const now = new Date().toISOString();
  return { ...structuredClone(source), id: newId(), name, createdAt: now, updatedAt: now };
}

export const createLink = (): ContactLink => ({ id: newId(), url: "" });

export const createExperience = (): ExperienceItem => ({
  id: newId(),
  position: "",
  company: "",
  city: "",
  start: "",
  end: "",
  isCurrent: false,
  description: "",
});

export const createEducation = (): EducationItem => ({
  id: newId(),
  institution: "",
  speciality: "",
  start: "",
  end: "",
});

export const createLanguage = (name = ""): LanguageItem => ({
  id: newId(),
  name,
  level: "intermediate",
});

export const createExtraItem = (): ExtraItem => ({
  id: newId(),
  title: "",
  subtitle: "",
  period: "",
  link: "",
  description: "",
});

export const createExtraSection = (title: string): ExtraSection => ({
  id: newId(),
  title,
  items: [createExtraItem()],
});
