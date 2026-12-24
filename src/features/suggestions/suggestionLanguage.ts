import type { DocumentLanguage } from "@/entities/resume";
import { getLanguage, type AppLanguage } from "@/shared/i18n";

/**
 * На каком языке предлагать готовые фразы: на языке резюме.
 * Для английского резюме словаря нет, поэтому подсказываем на языке приложения.
 */
export const getSuggestionLanguage = (resumeLanguage: DocumentLanguage): AppLanguage =>
  resumeLanguage === "en" ? getLanguage() : resumeLanguage;
