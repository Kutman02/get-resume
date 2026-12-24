import type { z } from "zod";
import type {
  ACCENT_IDS,
  contactsSchema,
  DENSITY_IDS,
  designSchema,
  DOCUMENT_LANGUAGES,
  educationSchema,
  experienceSchema,
  extraItemSchema,
  extraSectionSchema,
  FONT_IDS,
  LANGUAGE_LEVELS,
  languageSchema,
  linkSchema,
  resumeSchema,
  TEMPLATE_IDS,
} from "./schema";

export type Resume = z.infer<typeof resumeSchema>;
export type Contacts = z.infer<typeof contactsSchema>;
export type ContactLink = z.infer<typeof linkSchema>;
export type ExperienceItem = z.infer<typeof experienceSchema>;
export type EducationItem = z.infer<typeof educationSchema>;
export type LanguageItem = z.infer<typeof languageSchema>;
export type LanguageLevel = (typeof LANGUAGE_LEVELS)[number];
export type ExtraItem = z.infer<typeof extraItemSchema>;
export type ExtraSection = z.infer<typeof extraSectionSchema>;

export type Design = z.infer<typeof designSchema>;
export type TemplateId = (typeof TEMPLATE_IDS)[number];
export type AccentId = (typeof ACCENT_IDS)[number];
export type FontId = (typeof FONT_IDS)[number];
export type DensityId = (typeof DENSITY_IDS)[number];
export type DocumentLanguage = (typeof DOCUMENT_LANGUAGES)[number];

/** Разделы, которые есть в каждом резюме. */
export type FixedSectionId =
  | "contacts"
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "languages";
/** Свои разделы адресуются как "extra:<id>". */
export type ExtraSectionId = `extra:${string}`;
export type SectionId = FixedSectionId | ExtraSectionId;
