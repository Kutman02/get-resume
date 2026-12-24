import { nanoid } from "nanoid";
import { z } from "zod";

/** Вакансия, на которую человек хочет откликнуться. Правила те же, что в entities/resume/schema.ts. */
const text = z.string().catch("");
const timestamp = z.iso.datetime().catch(() => new Date().toISOString());

export const VACANCY_STATUSES = ["saved", "sent", "interview", "offer", "rejected"] as const;

export const vacancySchema = z.object({
  id: z.string().min(1).catch(() => nanoid(8)),
  createdAt: timestamp,
  updatedAt: timestamp,
  position: text,
  company: text,
  link: text,
  /** Полный текст вакансии: по нему ищем совпадения с резюме. */
  description: text,
  status: z.enum(VACANCY_STATUSES).catch("saved"),
  /** Каким резюме откликаемся. */
  resumeId: text,
  letter: text,
  notes: text,
});

export type Vacancy = z.infer<typeof vacancySchema>;
export type VacancyStatus = (typeof VACANCY_STATUSES)[number];

export function parseVacancy(raw: unknown): Vacancy | null {
  const result = vacancySchema.safeParse(raw);
  return result.success ? result.data : null;
}

export const createVacancy = (fields: Partial<Vacancy> = {}): Vacancy =>
  vacancySchema.parse(fields);
