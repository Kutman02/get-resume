import { readLegacyResumes } from "./legacy";
import { resumeSchema } from "./schema";
import type { Resume } from "./types";

/**
 * Чтение и запись в localStorage. Больше нигде в проекте к нему не обращаемся.
 * Каждое резюме лежит под своим ключом: правка одного не переписывает остальные,
 * и две открытые вкладки не затирают работу друг друга.
 */
const PREFIX = "get-resume:item:";
const MIGRATED_KEY = "get-resume:migrated";

const keyOf = (id: string) => PREFIX + id;

export function parseResume(raw: unknown): Resume | null {
  const result = resumeSchema.safeParse(raw);
  return result.success ? result.data : null;
}

function readItem(key: string): Resume | null {
  try {
    return parseResume(JSON.parse(localStorage.getItem(key) ?? "null"));
  } catch {
    return null;
  }
}

function migrateLegacyOnce(): void {
  if (localStorage.getItem(MIGRATED_KEY)) return;
  readLegacyResumes().forEach(writeResume);
  localStorage.setItem(MIGRATED_KEY, "1");
}

export function readAllResumes(): Resume[] {
  try {
    migrateLegacyOnce();
    return Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .map(readItem)
      .filter((resume) => resume !== null);
  } catch {
    // Хранилище запрещено настройками браузера: приложение работает, но без сохранения.
    return [];
  }
}

/** Бросает исключение, если память браузера заполнена или недоступна. */
export function writeResume(resume: Resume): void {
  localStorage.setItem(keyOf(resume.id), JSON.stringify(resume));
}

export function deleteResume(id: string): void {
  localStorage.removeItem(keyOf(id));
}

/** Сообщает об изменениях, сделанных в другой вкладке. */
export function watchOtherTabs(onChange: (id: string, resume: Resume | null) => void): void {
  window.addEventListener("storage", (event) => {
    if (!event.key?.startsWith(PREFIX)) return;
    onChange(event.key.slice(PREFIX.length), event.newValue ? readItem(event.key) : null);
  });
}
