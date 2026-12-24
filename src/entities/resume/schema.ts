import { nanoid } from "nanoid";
import { z } from "zod";

/**
 * Единственное описание того, как устроено резюме.
 * Типы в types.ts выводятся отсюда, поэтому поле добавляется в одном месте.
 *
 * Каждое поле имеет запасное значение (.catch): если файл или запись в браузере
 * повреждены частично, человек теряет одно поле, а не всё резюме.
 */

const text = z.string().catch("");
const id = z.string().min(1).catch(() => nanoid(8));
const timestamp = z.iso.datetime().catch(() => new Date().toISOString());
/** "2021-03", "2021" или пустая строка. */
const yearMonth = z.string().regex(/^\d{4}(-\d{2})?$/).catch("");
const list = <T extends z.ZodType>(item: T) => z.array(item).catch([]);

export const linkSchema = z.object({ id, url: text });

export const experienceSchema = z.object({
  id,
  position: text,
  company: text,
  city: text,
  start: yearMonth,
  end: yearMonth,
  isCurrent: z.boolean().catch(false),
  description: text,
});

export const educationSchema = z.object({
  id,
  institution: text,
  speciality: text,
  start: yearMonth,
  end: yearMonth,
});

export const LANGUAGE_LEVELS = ["beginner", "intermediate", "upper", "fluent", "native"] as const;

export const languageSchema = z.object({
  id,
  name: text,
  level: z.enum(LANGUAGE_LEVELS).catch("intermediate"),
});

export const extraItemSchema = z.object({
  id,
  title: text,
  subtitle: text,
  period: text,
  link: text,
  description: text,
});

/** Свой раздел: проекты, курсы, права, достижения. Названия и содержание задаёт человек. */
export const extraSectionSchema = z.object({
  id,
  title: text,
  items: list(extraItemSchema),
});

export const TEMPLATE_IDS = [
  "strict",
  "classic",
  "dense",
  "margin",
  "timeline",
  "sidebar",
  "rail",
  "banner",
] as const;
export const ACCENT_IDS = [
  "petrol",
  "ocean",
  "navy",
  "violet",
  "burgundy",
  "rust",
  "olive",
  "forest",
  "graphite",
] as const;
export const FONT_IDS = ["sans", "serif", "condensed"] as const;
export const DENSITY_IDS = ["compact", "normal", "spacious"] as const;
export const DOCUMENT_LANGUAGES = ["ky", "ru", "en"] as const;

export const designSchema = z.object({
  template: z.enum(TEMPLATE_IDS).catch("strict"),
  /** Готовый цвет или свой в виде "#rrggbb". */
  accent: z.union([z.enum(ACCENT_IDS), z.string().regex(/^#[\da-f]{6}$/i)]).catch("petrol"),
  font: z.enum(FONT_IDS).catch("sans"),
  density: z.enum(DENSITY_IDS).catch("normal"),
  language: z.enum(DOCUMENT_LANGUAGES).catch("ru"),
});

export const contactsSchema = z.object({
  fullName: text,
  position: text,
  phone: text,
  email: text,
  city: text,
  links: list(linkSchema),
  /** Фото хранится внутри резюме как data:image, адреса из интернета не принимаем. */
  photo: z.string().startsWith("data:image/").nullable().catch(null),
});

export const resumeSchema = z.object({
  id,
  /** Название в списке «Мои резюме». Пустое: показываем должность или имя. */
  name: text,
  createdAt: timestamp,
  updatedAt: timestamp,
  contacts: contactsSchema.catch(() => contactsSchema.parse({})),
  summary: text,
  experience: list(experienceSchema),
  education: list(educationSchema),
  skills: list(z.string()),
  languages: list(languageSchema),
  extras: list(extraSectionSchema),
  /** Порядок разделов на листе, см. sections.ts. */
  order: list(z.string()),
  /** Разделы, которые человек уже открывал. В них больше не показываем серый пример. */
  visited: list(z.string()),
  design: designSchema.catch(() => designSchema.parse({})),
});
