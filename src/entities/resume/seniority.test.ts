import { expect, it } from "vitest";
import { createExperience, createResume } from "./factory";
import { formatMonths, getTotalMonths, sortExperience } from "./seniority";
import type { ExperienceItem } from "./types";

const NOW = new Date(2026, 5, 1);
const job = (patch: Partial<ExperienceItem>): ExperienceItem => ({ ...createExperience(), ...patch });

it("складывает стаж и не считает одно время дважды", () => {
  const resume = {
    ...createResume(),
    experience: [
      job({ start: "2020-01", end: "2022-01" }),
      job({ start: "2021-01", end: "2023-01" }),
      job({ start: "2025-06", isCurrent: true }),
    ],
  };
  expect(getTotalMonths(resume, NOW)).toBe(48);
});

it("не ломается без дат и с перепутанными датами", () => {
  const resume = {
    ...createResume(),
    experience: [job({}), job({ start: "2022", end: "2020" })],
  };
  expect(getTotalMonths(resume, NOW)).toBe(0);
});

it("пишет срок словами", () => {
  expect(formatMonths(27)).toBe("2 года 3 мес.");
  expect(formatMonths(60)).toBe("5 лет");
  expect(formatMonths(0)).toBe("");
});

it("ставит текущую работу первой, а записи без дат последними", () => {
  const items = [
    job({ company: "без дат" }),
    job({ company: "старая", start: "2015", end: "2018" }),
    job({ company: "текущая", start: "2020", isCurrent: true }),
    job({ company: "средняя", start: "2018", end: "2020" }),
  ];
  expect(sortExperience(items).map((item) => item.company)).toEqual([
    "текущая",
    "средняя",
    "старая",
    "без дат",
  ]);
});
