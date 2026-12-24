import { deleteResume, readAllResumes, watchOtherTabs, writeResume } from "./storage";
import type { Resume } from "./types";

/**
 * Резюме в памяти приложения. Любое изменение само сохраняется в браузере,
 * поэтому кнопки «Сохранить» в интерфейсе нет.
 */
export type SaveStatus = "saved" | "saving" | "failed";

const SAVE_DELAY_MS = 250;

const byNewest = (a: Resume, b: Resume) => b.updatedAt.localeCompare(a.updatedAt);

let resumes: Resume[] = readAllResumes().sort(byNewest);
let status: SaveStatus = "saved";
let timer: number | undefined;
const unsaved = new Set<string>();
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((listener) => listener());

function flush(): void {
  window.clearTimeout(timer);
  if (unsaved.size === 0) return;
  try {
    for (const id of unsaved) {
      const resume = resumes.find((item) => item.id === id);
      if (resume) writeResume(resume);
      unsaved.delete(id);
    }
    status = "saved";
  } catch {
    status = "failed";
  }
  notify();
}

function scheduleSave(id: string): void {
  unsaved.add(id);
  status = "saving";
  window.clearTimeout(timer);
  timer = window.setTimeout(flush, SAVE_DELAY_MS);
}

// Вкладку закрыли или свернули раньше, чем сработала отложенная запись.
window.addEventListener("pagehide", flush);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") flush();
});

watchOtherTabs((id, incoming) => {
  if (unsaved.has(id)) return;
  const others = resumes.filter((item) => item.id !== id);
  resumes = (incoming ? [...others, incoming] : others).sort(byNewest);
  notify();
});

export const resumeStore = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getAll: () => resumes,
  getStatus: () => status,

  add(...added: Resume[]): void {
    resumes = [...added, ...resumes].sort(byNewest);
    added.forEach((resume) => scheduleSave(resume.id));
    notify();
  },

  update(id: string, change: (current: Resume) => Resume): void {
    resumes = resumes.map((resume) => {
      if (resume.id !== id) return resume;
      const next = change(resume);
      if (next === resume) return resume;
      scheduleSave(id);
      return { ...next, updatedAt: new Date().toISOString() };
    });
    notify();
  },

  remove(id: string): void {
    resumes = resumes.filter((resume) => resume.id !== id);
    unsaved.delete(id);
    deleteResume(id);
    notify();
  },
};
