import { describe, expect, it } from "vitest";
import { createResume } from "@/entities/resume";
import { createVacancy } from "@/entities/vacancy";
import { composeLetter } from "./letter/composeLetter";
import { readPastedText } from "./readPastedText";

const EMPTY_MATCH = { score: null, found: [], missing: [], conditions: [] };

describe("readPastedText", () => {
  it("находит должность и компанию во вставленном тексте", () => {
    const vacancy = readPastedText(
      createVacancy(),
      "Требуется: повар горячего цеха\nОсОО «Наубат» приглашает в команду",
    );
    expect(vacancy).toMatchObject({ position: "Повар горячего цеха", company: "ОсОО «Наубат»" });
  });

  it.each([
    ["Су-шеф в ресторан «Нават»", "Су-шеф", "Нават"],
    ["Продавец-консультант, г. Бишкек", "Продавец-консультант", ""],
    ["Бухгалтер (удалённо)", "Бухгалтер", ""],
    ["Менеджер по продажам в ОсОО «Ак-Сай»", "Менеджер по продажам", "ОсОО «Ак-Сай»"],
    ["Специалист в области закупок", "Специалист в области закупок", ""],
    ["Водитель на погрузчик – график 2/2", "Водитель на погрузчик", ""],
    ["Ашпозчу керек", "Ашпозчу", ""],
    ["«Нават» ресторанына су-шеф керек!", "Су-шеф", "Нават"],
    ["Бишкек шаарындагы кафеге даяшчы талап кылынат", "Даяшчы", ""],
    ["Жумушка чакырабыз: тигүүчү", "Тигүүчү", ""],
    ["ЖЧК «Ак-Сай» компаниясына башкы бухгалтер керек", "Башкы бухгалтер", "ЖЧК «Ак-Сай»"],
  ])("из «%s» берёт только должность", (title, position, company) => {
    expect(readPastedText(createVacancy(), `${title}\nТребования: опыт`)).toMatchObject({
      position,
      company,
    });
  });

  it.each([
    ["ЭКГ тартуу", ""],
    ["Снятие ЭКГ и перевязки", ""],
    ["Диплом КГМА или колледжа", ""],
    ["ОАО Ак-Марал, Ош", "ОАО Ак-Марал"],
    ["КГ «Ден Соолук»", "КГ «Ден Соолук»"],
    ["Компания:ОсОО«Ден Соолук»", "ОсОО«Ден Соолук»"],
  ])("в строке «%s» не принимает часть слова за компанию", (line, company) => {
    expect(readPastedText(createVacancy(), `Медайым керек\n${line}`).company).toBe(company);
  });

  it("не меняет то, что человек уже написал", () => {
    const vacancy = readPastedText(createVacancy({ position: "Су-шеф" }), "Повар\nКафе");
    expect(vacancy.position).toBe("Су-шеф");
  });
});

describe("composeLetter", () => {
  const vacancy = createVacancy({ position: "Повар", company: "Наубат" });
  const resume = createResume("Повар");
  resume.contacts.fullName = "Айгүл Асанова";
  resume.skills = ["Супы"];

  it.each(["ru", "ky", "en"] as const)("собирает письмо на языке %s", (language) => {
    const letter = composeLetter(resume, vacancy, EMPTY_MATCH, { language, isShort: false });
    for (const part of ["Айгүл Асанова", "Повар", "Наубат", "супы"]) expect(letter).toContain(part);
  });

  it("навыки из подсказок переводит на язык письма", () => {
    const cook = { ...createResume("Повар"), skills: ["Составление меню"] };
    const letter = composeLetter(cook, vacancy, EMPTY_MATCH, { language: "ky", isShort: true });
    expect(letter).toContain("меню түзүү");
  });

  it("на пустых данных не оставляет дыр в тексте", () => {
    const letter = composeLetter(createResume(), createVacancy(), EMPTY_MATCH, {
      language: "ru",
      isShort: true,
    });
    expect(letter).not.toMatch(/undefined|«»|\(\)| {2}|\n{3}|: \./);
  });
});
