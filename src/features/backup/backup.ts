import { cloneResume, getResumeTitle, parseResume, resumeStore, type Resume } from "@/entities/resume";
import { parseVacancy, vacancyStore, type Vacancy } from "@/entities/vacancy";
import { downloadBlob } from "@/shared/lib/files";
import { backupText } from "./messages";

/**
 * Копия всех данных одним файлом. Сервера у приложения нет, поэтому файл
 * нужен, чтобы перенести резюме на другое устройство или пережить очистку браузера.
 *
 * version 1: только резюме. version 2: резюме и вакансии. Загружаются оба вида.
 */
const FORMAT = "get-resume-backup";
const VERSION = 2;

interface Backup {
  resumes: Resume[];
  vacancies: Vacancy[];
}

export function saveBackup(): void {
  const content = JSON.stringify({
    format: FORMAT,
    version: VERSION,
    resumes: resumeStore.getAll(),
    vacancies: vacancyStore.getAll(),
  });
  const date = new Date().toISOString().slice(0, 10);
  downloadBlob(new Blob([content], { type: "application/json" }), `get-resume-${date}.json`);
}

/** Добавляет данные из файла и возвращает, сколько добавлено. Уже имеющееся не перезаписывает. */
export async function loadBackup(file: File): Promise<{ resumes: number; vacancies: number }> {
  const incoming = parseBackup(await file.text());

  const ownResumes = new Map(resumeStore.getAll().map((resume) => [resume.id, resume]));
  const resumes = incoming.resumes.flatMap((resume) => {
    const twin = ownResumes.get(resume.id);
    if (!twin) return [resume];
    if (twin.updatedAt === resume.updatedAt) return [];
    return [cloneResume(resume, backupText().fromBackup(getResumeTitle(resume)))];
  });

  const ownVacancies = new Set(vacancyStore.getAll().map((vacancy) => vacancy.id));
  const vacancies = incoming.vacancies.filter((vacancy) => !ownVacancies.has(vacancy.id));

  resumeStore.add(...resumes);
  vacancyStore.add(...vacancies);
  return { resumes: resumes.length, vacancies: vacancies.length };
}

export function parseBackup(text: string): Backup {
  const data: unknown = JSON.parse(text);
  const isBackup =
    typeof data === "object" && data !== null && "format" in data && data.format === FORMAT;
  if (!isBackup || !("resumes" in data) || !Array.isArray(data.resumes)) {
    throw new Error("Это не файл копии Get Resume");
  }
  const vacancies = "vacancies" in data && Array.isArray(data.vacancies) ? data.vacancies : [];
  return {
    resumes: data.resumes.map(parseResume).filter((resume) => resume !== null),
    vacancies: vacancies.map(parseVacancy).filter((vacancy) => vacancy !== null),
  };
}
