import { describe, expect, it } from "vitest";
import { findProfession } from "./findProfession";
import { PROFESSIONS } from "./professions";
import { searchCities, searchPositions, searchSkills } from "./search";

describe("findProfession", () => {
  it.each([
    ["Менеджер по продажам", "b2b-sales"],
    ["Менеджер", "management"],
    ["менеджер проектов", "project"],
    ["Системный администратор", "devops"],
    ["Администратор ресторана", "waiter"],
    ["Администратор", "admin"],
    ["Помощник бухгалтера", "accounting"],
    ["Frontend Developer", "frontend"],
    ["JavaScript developer", "frontend"],
    ["Java developer", "backend"],
    ["Электромонтажник", "electrician"],
    ["ПОВАР", "cook"],
    ["Старший повар в ресторан", "cook"],
    ["Космонавт", "universal"],
    ["", "universal"],
    ["Ашпозчу", "cook"],
    ["Улук ашпозчу", "cook"],
    ["Мугалим", "teacher"],
    ["Математика мугалими", "teacher"],
    ["Айдоочу", "driver"],
    ["Тигүүчү", "sewing"],
    ["тигуучу", "sewing"],
    ["Медайым", "nurse"],
    ["Кароолчу", "security"],
    ["Курулушчу", "foreman"],
    ["Башкаруучу", "management"],
  ])("«%s» это %s", (position, id) => {
    expect(findProfession(position).id).toBe(id);
  });

  it.each(["ru", "ky"] as const)("узнаёт каждую должность из своего же списка: %s", (language) => {
    const wrong = PROFESSIONS.flatMap((profession) =>
      profession[language].positions.filter(
        (position) => findProfession(position).id !== profession.id,
      ),
    );
    expect(wrong).toEqual([]);
  });

  it.each(["ru", "ky"] as const)("у каждой сферы есть всё для подсказок и примера: %s", (language) => {
    expect(new Set(PROFESSIONS.map((profession) => profession.id)).size).toBe(PROFESSIONS.length);
    for (const profession of PROFESSIONS) {
      const { label, skills, duties, summary, workplace, speciality } = profession[language];
      expect(skills.length).toBeGreaterThanOrEqual(10);
      expect(new Set(skills).size).toBe(skills.length);
      expect(duties.length).toBeGreaterThanOrEqual(4);
      expect([label, summary, workplace, speciality].every(Boolean)).toBe(true);
    }
  });
});

describe("подсказки при вводе", () => {
  it("находит по началу любого слова и ставит точные совпадения выше", () => {
    expect(searchPositions("прод", "ru")[0]).toMatch(/^Прод/);
    expect(searchPositions("прод", "ru")).toContain("Менеджер по продажам");
    expect(searchSkills("excel", "ru")).toContain("Microsoft Excel");
  });

  it("не предлагает то, что уже введено, и молчит на пустом поле", () => {
    expect(searchPositions("Швея", "ru")).not.toContain("Швея");
    expect(searchPositions("", "ru")).toEqual([]);
  });

  it("находит кыргызские слова, набранные без букв ө, ү, ң", () => {
    expect(searchPositions("тигуу", "ky")).toContain("Тигүүчү");
    expect(searchCities("озг", "ky")).toEqual(["Өзгөн"]);
  });

  it("по слову на другом языке предлагает вариант на нужном", () => {
    expect(searchPositions("повар", "ky")).toContain("Ашпозчу");
    expect(searchPositions("ашпоз", "ru")).toContain("Повар");
  });
});
