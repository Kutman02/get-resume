import type { Resume } from "@/entities/resume";
import { Button } from "@/shared/ui";
import { reviewText } from "../messages";
import type { Issue } from "../types";

interface IssueListProps {
  title: string;
  issues: Issue[];
  onOpen: (section: Issue["section"]) => void;
  onFix: (change: (resume: Resume) => Resume) => void;
}

export function IssueList({ title, issues, onOpen, onFix }: IssueListProps) {
  if (issues.length === 0) return null;
  return (
    <section>
      <h2 className="mb-1.5 font-semibold">{title}</h2>
      <ul className="divide-y divide-line rounded-lg border border-line">
        {issues.map(({ id, title: text, advice, section, fix }) => (
          <li key={id} className="flex items-center gap-3 py-2 pr-2 pl-3">
            <div className="min-w-0 flex-1">
              <p className="font-medium">{text}</p>
              <p className="text-[13px] leading-[1.15rem] text-muted">{advice}</p>
            </div>
            <Button onClick={() => (fix ? onFix(fix.apply) : onOpen(section))}>
              {fix ? fix.label : reviewText().fix}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
