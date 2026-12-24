import { useSyncExternalStore } from "react";

/** Языки приложения. Язык самого резюме выбирают отдельно: он хранится в resume.design.language. */
export const APP_LANGUAGES = ["ky", "ru"] as const;
export type AppLanguage = (typeof APP_LANGUAGES)[number];

/** Одно и то же на каждом языке приложения. */
export type Localized<T> = Record<AppLanguage, T>;

const STORAGE_KEY = "get-resume:language";

const isAppLanguage = (value: unknown): value is AppLanguage =>
  APP_LANGUAGES.some((language) => language === value);

/** Сначала выбор человека, затем язык браузера. */
function readLanguage(): AppLanguage {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isAppLanguage(saved)) return saved;
  } catch {
    // Хранилище запрещено настройками браузера: выбор проживёт до закрытия вкладки.
  }
  return navigator.languages.some((tag) => tag.startsWith("ky")) ? "ky" : "ru";
}

let current = readLanguage();
const listeners = new Set<() => void>();

function apply(language: AppLanguage): void {
  current = language;
  document.documentElement.lang = language;
  listeners.forEach((listener) => listener());
}

apply(current);

// Язык сменили в другой вкладке.
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY) apply(readLanguage());
});

export const getLanguage = (): AppLanguage => current;

export function setLanguage(language: AppLanguage): void {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // См. readLanguage.
  }
  apply(language);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Подписан App: при смене языка он перерисовывает всё приложение. Остальным хватает текстов из messages.ts. */
export const useLanguage = (): AppLanguage => useSyncExternalStore(subscribe, getLanguage);
