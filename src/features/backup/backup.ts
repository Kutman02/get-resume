import { cloneResume, getResumeTitle, parseResume, resumeStore, type Resume } from "@/entities/resume";
import { downloadBlob } from "@/shared/lib/files";

/**
 * Копия всех резюме одним файлом. Сервера у приложения нет, поэтому файл
 * нужен, чтобы перенести резюме на другое устройство или пережить очистку браузера.
 */
const FORMAT = "get-resume-backup";

export function saveBackup(resumes: Resume[]): void {
  const content = JSON.stringify({ format: FORMAT, version: 1, resumes });
  const date = new Date().toISOString().slice(0, 10);
  downloadBlob(new Blob([content], { type: "application/json" }), `get-resume-${date}.json`);
}

/** Добавляет резюме из файла и возвращает их количество. Уже имеющиеся не перезаписывает. */
export async function loadBackup(file: File): Promise<number> {
  const incoming = parseBackup(await file.text());
  const existing = new Map(resumeStore.getAll().map((resume) => [resume.id, resume]));

  const added = incoming.flatMap((resume) => {
    const twin = existing.get(resume.id);
    if (!twin) return [resume];
    if (twin.updatedAt === resume.updatedAt) return [];
    return [cloneResume(resume, `${getResumeTitle(resume)} (из копии)`)];
  });

  resumeStore.add(...added);
  return added.length;
}

function parseBackup(text: string): Resume[] {
  const data: unknown = JSON.parse(text);
  const isBackup =
    typeof data === "object" && data !== null && "format" in data && data.format === FORMAT;
  if (!isBackup || !("resumes" in data) || !Array.isArray(data.resumes)) {
    throw new Error("Это не файл копии Get Resume");
  }
  return data.resumes.map(parseResume).filter((resume) => resume !== null);
}
