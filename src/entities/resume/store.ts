import { createCollection } from "@/shared/lib/collection";
import { readLegacyResumes } from "./legacy";
import { resumeSchema } from "./schema";
import type { Resume } from "./types";

const MIGRATED_KEY = "get-resume:migrated";

export function parseResume(raw: unknown): Resume | null {
  const result = resumeSchema.safeParse(raw);
  return result.success ? result.data : null;
}

/**
 * Все резюме человека. Любое изменение само сохраняется в браузере,
 * поэтому кнопки «Сохранить» в интерфейсе нет.
 */
export const resumeStore = createCollection<Resume>({
  prefix: "get-resume:item:",
  parse: parseResume,
  beforeLoad(write) {
    if (localStorage.getItem(MIGRATED_KEY)) return;
    readLegacyResumes().forEach(write);
    localStorage.setItem(MIGRATED_KEY, "1");
  },
});
