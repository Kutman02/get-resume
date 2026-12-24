import { resumeSchema } from "./schema";
import type { Resume } from "./types";

/**
 * Перенос резюме, сохранённых прежней версией приложения (GeneResume).
 * Старую запись не удаляем: она остаётся в браузере как запасная копия.
 */
const LEGACY_KEY = "geneResume_saved_templates";

type Raw = Record<string, unknown>;

const isRaw = (value: unknown): value is Raw => typeof value === "object" && value !== null;
const asList = (value: unknown): Raw[] => (Array.isArray(value) ? value.filter(isRaw) : []);
const asText = (value: unknown): string => (typeof value === "string" ? value : "");
/** "2021-03-15" → "2021-03" */
const asYearMonth = (value: unknown): string => asText(value).slice(0, 7);

function convertExperience(item: Raw) {
  const period = asText(item.period);
  const description = asText(item.description);
  return {
    position: asText(item.position) || asText(item.jobTitle),
    company: asText(item.company),
    start: asYearMonth(item.startDate),
    end: asYearMonth(item.endDate),
    // Свободный текст периода в новые поля дат не разложить, поэтому оставляем его в описании.
    description: period ? [period, description].filter(Boolean).join("\n") : description,
  };
}

function convertProject(item: Raw) {
  const techs = Array.isArray(item.techs) ? item.techs : item.technologies;
  const techLine = Array.isArray(techs) && techs.length > 0 ? `Технологии: ${techs.join(", ")}` : "";
  return {
    title: asText(item.title) || asText(item.name),
    subtitle: asText(item.role),
    link: asText(item.link),
    description: [asText(item.description), techLine].filter(Boolean).join("\n"),
  };
}

function convertResume(entry: Raw): Resume | null {
  const { data } = entry;
  if (!isRaw(data)) return null;
  const projects = asList(data.projects).map(convertProject);
  return resumeSchema.parse({
    id: entry.id,
    updatedAt: entry.updatedAt,
    createdAt: entry.updatedAt,
    contacts: {
      fullName: data.fullName,
      position: data.role,
      phone: data.phone,
      email: data.email,
      photo: data.photoDataUrl,
    },
    summary: data.summary,
    experience: asList(data.experiences).map(convertExperience),
    skills: data.skills,
    extras: projects.length > 0 ? [{ title: "Проекты", items: projects }] : [],
    visited: ["contacts", "summary", "experience", "education", "skills", "languages"],
    design: { template: "strict" },
  });
}

export function readLegacyResumes(): Resume[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(LEGACY_KEY) ?? "[]");
    return asList(parsed)
      .map(convertResume)
      .filter((resume) => resume !== null);
  } catch {
    return [];
  }
}
