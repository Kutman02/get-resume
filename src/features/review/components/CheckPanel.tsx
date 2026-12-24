import { Check } from "lucide-react";
import type { ReactNode } from "react";
import type { Resume } from "@/entities/resume";
import { reviewText } from "../messages";
import type { Issue, Review } from "../types";
import { IssueList } from "./IssueList";

interface CheckPanelProps {
  review: Review;
  onOpen: (section: Issue["section"]) => void;
  onFix: (change: (resume: Resume) => Resume) => void;
  /** Что предложить после проверки: скачать, сравнить с вакансией. */
  children: ReactNode;
}

function getVerdict({ issues }: Review): string {
  const { verdict } = reviewText();
  if (issues.some((issue) => issue.severity === "must")) return verdict.must;
  return issues.length > 0 ? verdict.should : verdict.perfect;
}

/** Советы по резюме: что исправить и что уже хорошо. */
export function CheckPanel({ review, onOpen, onFix, children }: CheckPanelProps) {
  const t = reviewText();
  const { score, issues, passed } = review;
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 flex items-baseline gap-2">
          <span className="text-2xl font-semibold tabular-nums">{score}%</span>
          <span className="text-muted">{getVerdict(review)}</span>
        </p>
        <div className="h-1.5 overflow-hidden rounded-full bg-line" aria-hidden>
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
      <IssueList
        title={t.mustTitle}
        issues={issues.filter((issue) => issue.severity === "must")}
        onOpen={onOpen}
        onFix={onFix}
      />
      <IssueList
        title={t.shouldTitle}
        issues={issues.filter((issue) => issue.severity === "should")}
        onOpen={onOpen}
        onFix={onFix}
      />
      {children}
      <details>
        <summary className="w-fit rounded-md font-medium text-primary">
          {t.passedTitle(passed.length)}
        </summary>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">
          {passed.map((item) => (
            <li key={item} className="flex items-start gap-1.5 text-[13px]">
              <Check size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
