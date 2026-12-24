import type { Resume, SectionId } from "@/entities/resume";
import type { RuleId } from "./messages";

/** must: без этого резюме не сработает. should: сделает резюме сильнее. */
export type Severity = "must" | "should";

export interface Issue {
  id: RuleId;
  severity: Severity;
  /** Где это исправить. */
  section: SectionId | "design";
  title: string;
  advice: string;
  /** Если приложение может исправить само. */
  fix?: { label: string; apply: (resume: Resume) => Resume };
}

export interface ReviewInput {
  resume: Resume;
  /** Число страниц, если уже посчитано. */
  pages: number | null;
}

/** Одна проверка. Возвращает замечание, null, если всё хорошо, или "skip", если проверять ещё нечего. */
export interface Rule {
  id: RuleId;
  severity: Severity;
  /**
   * content: заполненная часть резюме, даёт очки. Все вместе дают 100.
   * mistake: ошибка в уже написанном, очки снимает.
   */
  kind: "content" | "mistake";
  points: number;
  check: (input: ReviewInput) => Omit<Issue, "id" | "severity"> | null | "skip";
}

export interface Review {
  /** Готовность от 0 до 100. */
  score: number;
  issues: Issue[];
  passed: string[];
}
