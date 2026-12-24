import { describe, expect, it } from "vitest";
import { createExperience, createLanguage, createResume, type Resume } from "@/entities/resume";
import { translatePhrase } from "./phrases";
import { PROFESSIONS } from "./professions";
import { translateResume } from "./translateResume";

/** Перевод опирается на порядок: третий навык по-русски это третий навык по-кыргызски. */
it.each(PROFESSIONS.map((profession) => [profession.id, profession] as const))(
  "списки на двух языках совпадают по длине: %s",
  (_, { ru, ky }) => {
    expect(ky.positions).toHaveLength(ru.positions.length);
    expect(ky.skills).toHaveLength(ru.skills.length);
    expect(ky.duties).toHaveLength(ru.duties.length);
  },
);

it("одинаковые навыки у разных профессий переведены одинаково", () => {
  const translations = new Map<string, Set<string>>();
  for (const { ru, ky } of PROFESSIONS) {
    ru.skills.forEach((skill, index) => {
      const known = translations.get(skill) ?? new Set();
      translations.set(skill, known.add(ky.skills[index] ?? ""));
    });
  }
  const different = [...translations].filter(([, variants]) => variants.size > 1);
  expect(different.map(([skill]) => skill)).toEqual([]);
});

describe("translatePhrase", () => {
  it("переводит фразы из подсказок в обе стороны", () => {
    expect(translatePhrase("Повар", "ky")).toBe("Ашпозчу");
    expect(translatePhrase("ашпозчу", "ru")).toBe("Повар");
    expect(translatePhrase("Английский", "ky")).toBe("Англисче");
  });

  it("свой текст человека не трогает", () => {
    expect(translatePhrase("Готовлю бешбармак", "ky")).toBe("Готовлю бешбармак");
  });
});

it("переводит резюме, собранное из подсказок, а имена и свой текст оставляет", () => {
  const resume: Resume = {
    ...createResume("Повар"),
    skills: ["Горячий цех", "Составление меню", "Мой секретный соус"],
    languages: [createLanguage("Русский")],
    experience: [
      {
        ...createExperience(),
        position: "Су-шеф",
        company: "Кафе «Наубат»",
        city: "Узген",
        description: "Приготовление блюд по технологическим картам\nПридумал новое меню",
      },
    ],
  };
  resume.contacts.fullName = "Айгүл Асанова";
  const translated = translateResume(resume, "ky");
  expect(translated.contacts).toMatchObject({ position: "Ашпозчу", fullName: "Айгүл Асанова" });
  expect(translated.skills).toEqual(expect.arrayContaining(["Меню түзүү", "Мой секретный соус"]));
  expect(translated.languages[0]?.name).toBe("Орусча");
  expect(translated.experience[0]).toMatchObject({ company: "Кафе «Наубат»", city: "Өзгөн" });
  expect(translated.experience[0]?.description).toMatch(/Придумал новое меню$/);
  expect(translateResume(translated, "ru").contacts.position).toBe("Повар");
});
