import type { Resume } from "@/entities/resume";
import { reviewText } from "./messages";
import { contactRules } from "./rules/contacts";
import { contentRules } from "./rules/content";
import { experienceRules } from "./rules/experience";
import type { Issue, Review } from "./types";

/** Новое правило: добавьте его в подходящий файл папки rules, а тексты в messages.ts. */
export const RULES = [...contactRules, ...experienceRules, ...contentRules];

export function reviewResume(resume: Resume, pages: number | null = null): Review {
  const issues: Issue[] = [];
  const passed: string[] = [];
  let score = 0;

  for (const { id, severity, kind, points, check } of RULES) {
    const result = check({ resume, pages });
    if (result === "skip") continue;
    if (result) {
      issues.push({ id, severity, ...result });
      if (kind === "mistake") score -= points;
    } else {
      passed.push(reviewText().passed[id]);
      if (kind === "content") score += points;
    }
  }

  return { score: Math.max(0, score), issues, passed };
}
