import {
  extraSectionId,
  filledEducation,
  filledExtraItems,
  filledLanguages,
} from "@/entities/resume";
import { isSampleSummary } from "@/features/suggestions";
import { normalize } from "@/shared/lib/text";
import { reviewText } from "../messages";
import type { Rule } from "../types";

const SUMMARY_MIN = 80;
const SUMMARY_MAX = 700;
const SKILLS_MIN = 5;
const SKILLS_MAX = 20;
const PAGES_MAX = 2;

/** Начала слов, которые пишут почти все. Работодатель их пропускает. */
const CLICHES = [
  "коммуникабельн",
  "стрессоустойчив",
  "целеустремлен",
  "исполнительност",
  "легкообучаем",
  "без вредных привычек",
  "командный игрок",
  "жоопкерчиликтүү",
  "тырышчаак",
  "эмгекчил",
  "стресске туруктуу",
  "зыяндуу адаттар",
].map(normalize);

export const contentRules: Rule[] = [
  {
    id: "summary",
    severity: "should",
    kind: "content",
    points: 15,
    check: ({ resume }) => {
      const t = reviewText();
      const { length } = resume.summary.trim();
      const section = "summary";
      if (length === 0) return { section, ...t.noSummary };
      if (length < SUMMARY_MIN) return { section, ...t.shortSummary };
      if (length > SUMMARY_MAX) return { section, ...t.longSummary };
      return null;
    },
  },
  {
    id: "own-words",
    severity: "must",
    kind: "mistake",
    points: 10,
    check: ({ resume }) => {
      if (!resume.summary.trim()) return "skip";
      return isSampleSummary(resume.summary)
        ? { section: "summary", ...reviewText().sampleSummary }
        : null;
    },
  },
  {
    id: "cliches",
    severity: "should",
    kind: "mistake",
    points: 5,
    check: ({ resume }) => {
      const text = [resume.summary, ...resume.skills].join(" ").trim();
      if (!text) return "skip";
      const found = CLICHES.find((cliche) => normalize(text).includes(cliche));
      if (!found) return null;
      const phrase = text.slice(normalize(text).indexOf(found)).match(/^[^.,;!?\n]{0,40}/)?.[0] ?? "";
      const { title, advice } = reviewText().cliche;
      return {
        section: normalize(resume.summary).includes(found) ? "summary" : "skills",
        title,
        advice: advice(phrase.split(" ", 3).join(" ").trim()),
      };
    },
  },
  {
    id: "skills",
    severity: "should",
    kind: "content",
    points: 10,
    check: ({ resume }) => {
      const { noSkills, fewSkills, manySkills } = reviewText();
      const count = resume.skills.length;
      const section = "skills";
      if (count < SKILLS_MIN) {
        const title = count === 0 ? noSkills : fewSkills.title;
        return { section, title, advice: fewSkills.advice(SKILLS_MIN) };
      }
      if (count > SKILLS_MAX) {
        return { section, title: manySkills.title, advice: manySkills.advice(SKILLS_MAX) };
      }
      return null;
    },
  },
  {
    id: "education",
    severity: "should",
    kind: "content",
    points: 5,
    check: ({ resume }) =>
      filledEducation(resume).length > 0
        ? null
        : { section: "education", ...reviewText().noEducation },
  },
  {
    id: "languages",
    severity: "should",
    kind: "content",
    points: 5,
    check: ({ resume }) =>
      filledLanguages(resume).length > 0
        ? null
        : { section: "languages", ...reviewText().noLanguages },
  },
  {
    id: "empty-extra",
    severity: "should",
    kind: "mistake",
    points: 5,
    check: ({ resume }) => {
      if (resume.extras.length === 0) return "skip";
      const empty = resume.extras.find((extra) => filledExtraItems(extra).length === 0);
      if (!empty) return null;
      const { title, advice, untitled } = reviewText().emptySection;
      return {
        section: extraSectionId(empty),
        title: title(empty.title.trim() || untitled),
        advice,
      };
    },
  },
  {
    id: "pages",
    severity: "should",
    kind: "mistake",
    points: 5,
    check: ({ pages }) => {
      if (pages === null) return "skip";
      const { title, advice } = reviewText().manyPages;
      return pages <= PAGES_MAX ? null : { section: "design", title: title(pages), advice };
    },
  },
];
