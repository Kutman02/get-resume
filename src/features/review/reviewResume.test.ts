import { expect, it } from "vitest";
import {
  createEducation,
  createExperience,
  createLanguage,
  createResume,
  type Resume,
} from "@/entities/resume";
import { findProfession, PROFESSIONS } from "@/features/suggestions";
import { setLanguage } from "@/shared/i18n";
import { reviewResume, RULES } from "./reviewResume";

const idsOf = (resume: Resume, pages?: number) =>
  reviewResume(resume, pages).issues.map((issue) => issue.id);

const good: Resume = {
  ...createResume("Повар"),
  summary:
    "Готовлю пять лет, последние два года старшим в горячем цехе. Лучше всего получаются супы и мясо. Ищу кухню с открытой посадкой.",
  experience: [
    {
      ...createExperience(),
      position: "Повар",
      company: "Кафе",
      start: "2021-03",
      isCurrent: true,
      description: "Готовлю до 120 блюд за смену\nОбучаю новичков",
    },
  ],
  education: [{ ...createEducation(), institution: "Колледж" }],
  skills: ["Супы", "Соусы", "Мясо", "Рыба", "Выпечка"],
  languages: [createLanguage("Русский")],
};
good.contacts = { ...good.contacts, fullName: "Айгүл Асанова", phone: "+996555", city: "Ош" };

it("хорошему резюме ставит 100%", () => {
  expect(reviewResume(good, 1)).toMatchObject({ score: 100, issues: [] });
});

it("очки за заполненные части в сумме дают 100", () => {
  const points = RULES.filter(({ kind }) => kind === "content").map((rule) => rule.points);
  expect(points.reduce((sum, value) => sum + value, 0)).toBe(100);
});

it("за одни контакты не обещает почти готовое резюме и не хвалит за пустые разделы", () => {
  const review = reviewResume({ ...createResume("Повар"), contacts: good.contacts });
  expect(review.score).toBe(35);
  expect(review.passed).not.toContain("Есть результаты в цифрах");
});

it("снимает очки за ошибки", () => {
  const broken = { ...good, contacts: { ...good.contacts, email: "aigul@" } };
  expect(reviewResume(broken).score).toBe(90);
});

it("пустому резюме называет обязательное и не падает", () => {
  const review = reviewResume(createResume());
  expect(review.score).toBe(0);
  expect(idsOf(createResume())).toEqual(expect.arrayContaining(["name", "position", "reach"]));
});

it("замечает нетронутый пример, избитые слова и лишние страницы", () => {
  const sample = findProfession("Повар").ky.summary;
  expect(idsOf({ ...good, summary: sample })).toContain("own-words");
  expect(idsOf({ ...good, skills: [...good.skills, "Коммуникабельность"] })).toContain("cliches");
  expect(idsOf(good, 3)).toContain("pages");
});

it("сам расставляет работы по датам", () => {
  const old = { ...createExperience(), position: "Помощник", start: "2015", end: "2018", description: "1\n2" };
  const mixed = { ...good, experience: [old, ...good.experience] };
  const issue = reviewResume(mixed).issues.find(({ id }) => id === "sorting");
  expect(issue?.fix).toBeDefined();
  expect(idsOf(issue?.fix?.apply(mixed) ?? mixed)).not.toContain("sorting");
});

it("видит окончание раньше начала", () => {
  const experience = good.experience.map((item) => ({ ...item, isCurrent: false, end: "2020-01" }));
  expect(idsOf({ ...good, experience })).toContain("date-order");
});

it("не предлагает примеров, на которые само же ругается", () => {
  const scolded = PROFESSIONS.flatMap(({ id, ru, ky }) =>
    [ru, ky]
      .filter(({ summary, skills }) => idsOf({ ...good, summary, skills }).includes("cliches"))
      .map(() => id),
  );
  expect(scolded).toEqual([]);
});

it("говорит на языке приложения", () => {
  setLanguage("ky");
  const [issue] = reviewResume(createResume()).issues;
  setLanguage("ru");
  expect(issue?.title).toBe("Аты-жөнүңүз жок");
});
