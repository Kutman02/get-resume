import { filledExperience, sortExperience, type ExperienceItem } from "@/entities/resume";
import { reviewText } from "../messages";
import type { Rule } from "../types";

const section = "experience";

const nameOf = (item: ExperienceItem) => item.position.trim() || item.company.trim() || reviewText().unnamedJob;
const countLines = (item: ExperienceItem) => item.description.split("\n").filter((line) => line.trim()).length;
const listNames = (items: ExperienceItem[]) => items.map((item) => `«${nameOf(item)}»`).join(", ");

export const experienceRules: Rule[] = [
  {
    id: "experience",
    severity: "should",
    kind: "content",
    points: 15,
    check: ({ resume }) =>
      filledExperience(resume).length > 0
        ? null
        : { section, ...reviewText().noExperience },
  },
  {
    id: "date-order",
    severity: "must",
    kind: "mistake",
    points: 10,
    check: ({ resume }) => {
      const items = filledExperience(resume);
      if (items.length === 0) return "skip";
      const wrong = items.filter(
        (item) => !item.isCurrent && item.start && item.end && item.end < item.start.slice(0, item.end.length),
      );
      const { title, advice } = reviewText().wrongDates;
      return wrong.length === 0 ? null : { section, title, advice: advice(listNames(wrong)) };
    },
  },
  {
    id: "dates",
    severity: "should",
    kind: "mistake",
    points: 5,
    check: ({ resume }) => {
      const items = filledExperience(resume);
      if (items.length === 0) return "skip";
      const missing = items.filter((item) => !item.start || (!item.end && !item.isCurrent));
      const { title, advice } = reviewText().noDates;
      return missing.length === 0 ? null : { section, title, advice: advice(listNames(missing)) };
    },
  },
  {
    id: "sorting",
    severity: "should",
    kind: "mistake",
    points: 5,
    check: ({ resume }) => {
      if (filledExperience(resume).length < 2) return "skip";
      const sorted = sortExperience(resume.experience);
      const { title, advice, fix } = reviewText().wrongOrder;
      return sorted.every((item, index) => item === resume.experience[index])
        ? null
        : {
            section,
            title,
            advice,
            fix: {
              label: fix,
              apply: (current) => ({ ...current, experience: sortExperience(current.experience) }),
            },
          };
    },
  },
  {
    id: "duties",
    severity: "should",
    kind: "content",
    points: 10,
    check: ({ resume }) => {
      const items = filledExperience(resume);
      if (items.length === 0) return "skip";
      const short = items.filter((item) => countLines(item) < 2);
      const { title, advice } = reviewText().fewDuties;
      return short.length === 0 ? null : { section, title, advice: advice(listNames(short)) };
    },
  },
  {
    id: "numbers",
    severity: "should",
    kind: "content",
    points: 5,
    check: ({ resume }) => {
      const items = filledExperience(resume);
      if (items.length === 0) return "skip";
      return items.some((item) => /\d/.test(item.description))
        ? null
        : { section, ...reviewText().noNumbers };
    },
  },
];
