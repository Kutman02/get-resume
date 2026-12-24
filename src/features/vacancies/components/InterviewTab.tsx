import type { Resume } from "@/entities/resume";
import { vacancyStore, type Vacancy } from "@/entities/vacancy";
import { TextArea } from "@/shared/ui";
import { getInterviewQuestions } from "../interview/questions";
import type { Match } from "../match/matchVacancy";
import { vacanciesText } from "./messages";

interface InterviewTabProps {
  resume?: Resume;
  vacancy: Vacancy;
  match: Match | null;
}

export function InterviewTab({ resume, vacancy, match }: InterviewTabProps) {
  return (
    <div className="space-y-5">
      <TextArea
        label={vacanciesText().notes}
        rows={3}
        value={vacancy.notes}
        onChange={(notes) => vacancyStore.update(vacancy.id, (current) => ({ ...current, notes }))}
      />
      {getInterviewQuestions(resume, match).map((group) => (
        <section key={group.title}>
          <h2 className="mb-1.5 font-semibold">{group.title}</h2>
          <ul className="space-y-2">
            {group.questions.map((question) => (
              <li key={question.text}>
                <p className="font-medium">{question.text}</p>
                <p className="text-[13px] leading-[1.15rem] text-muted">{question.hint}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
