import { filledExperience, type Resume } from "@/entities/resume";
import { translatePhrase } from "@/features/suggestions";
import { getLanguage } from "@/shared/i18n";
import { toMidSentence } from "@/shared/lib/text";
import type { Match } from "../match/matchVacancy";
import { interviewText } from "./messages";

export interface Question {
  text: string;
  /** Как подготовить ответ. */
  hint: string;
}

export interface QuestionGroup {
  title: string;
  questions: Question[];
}

const MAX_PER_KIND = 3;
/** Документы и вещи: их просто показывают, рассказывать о них нечего. */
const NOT_A_STORY =
  /книжка|удостоверение|сертификат|справка|паспорт|разряд|допуск|права категори|сво[йяё] |китепче|күбөлүк|уруксат|сунуш кат|^өз /i;

/** Вопросы, к которым стоит подготовиться: общие и подобранные под резюме и вакансию. */
export function getInterviewQuestions(resume: Resume | undefined, match: Match | null): QuestionGroup[] {
  const t = interviewText();
  const [lastJob] = resume ? filledExperience(resume) : [];
  const company = lastJob?.company.trim();
  const pick = (skills: string[] = []) =>
    skills
      .filter((skill) => !NOT_A_STORY.test(skill))
      .slice(0, MAX_PER_KIND)
      .map((skill) => toMidSentence(translatePhrase(skill, getLanguage())));
  const personal: Question[] = [
    ...pick(match?.found).map((skill) => ({ text: t.foundSkill(skill), hint: t.foundSkillHint })),
    ...pick(match?.missing).map((skill) => ({
      text: t.missingSkill(skill),
      hint: t.missingSkillHint,
    })),
    ...(company
      ? [{ text: lastJob?.isCurrent ? t.whyChange(company) : t.whyLeft(company), hint: t.whyHint }]
      : []),
  ];
  return [
    { title: t.surely, questions: t.aboutYou },
    { title: t.forVacancy, questions: personal },
    { title: t.askThem, questions: t.yourQuestions },
  ].filter((group) => group.questions.length > 0);
}
