import { describe, expect, it } from "vitest";
import { createExperience, createLanguage, createResume, type Resume } from "@/entities/resume";
import { createVacancy } from "@/entities/vacancy";
import { describeCondition } from "./conditions";
import { matchVacancy } from "./matchVacancy";
import { pickResume } from "./pickResume";
import { indexText, mentionsSkill } from "./textIndex";

const vacancyOf = (description: string) => createVacancy({ description });

describe("mentionsSkill", () => {
  it.each([
    ["Умение работать на кассе", "Работа с кассой"],
    ["Опыт холодных звонков", "Холодные звонки"],
    ["уверенное владение MS Excel", "Microsoft Excel"],
    ["Умеете вести переговоры", "Ведение переговоров"],
    ["Нужны права категории B", "Права категории B"],
    ["Знание React и TypeScript", "TypeScript"],
    ["Кассада иштөө тажрыйбасы", "Касса менен иштөө"],
    ["Документтерди жүргүзө билүү, кардарларга кеңеш", "Кардарларга кеңеш берүү"],
    ["Сүйлөшүүлөрдү жүргүзгөн адам керек", "Сүйлөшүүлөрдү жүргүзүү"],
    ["Работа с кассой", "Касса менен иштөө"],
    ["Кассада иштөө", "Работа с кассой"],
  ])("в «%s» есть «%s»", (text, skill) => {
    expect(mentionsSkill(indexText(text), skill)).toBe(true);
  });

  it.each([
    ["Знание JavaScript", "Java"],
    ["Дружная команда", "Работа в команде"],
    ["Категория C", "Права категории B"],
    ["Холодный цех. Входящие звонки", "Холодные звонки"],
  ])("в «%s» нет «%s»", (text, skill) => {
    expect(mentionsSkill(indexText(text), skill)).toBe(false);
  });
});

describe("matchVacancy", () => {
  const resume: Resume = {
    ...createResume("Бухгалтер"),
    skills: ["1С: Бухгалтерия", "Microsoft Excel"],
    languages: [createLanguage("Русский")],
    experience: [
      {
        ...createExperience(),
        position: "Бухгалтер",
        start: "2020-01",
        end: "2022-01",
        description: "Расчёт заработной платы",
      },
    ],
  };

  it("делит требования на те, что есть, и те, которых не хватает", () => {
    const match = matchVacancy(
      resume,
      vacancyOf(`Главный бухгалтер
        Опыт работы от 3 лет, высшее образование.
        Знание Excel, расчёт зарплаты и заработной платы, акты сверки.
        Программы: SAP.
        Свободное владение английским языком.`),
    );
    expect(match.found).toEqual(expect.arrayContaining(["Microsoft Excel", "Расчёт заработной платы"]));
    expect(match.missing).toEqual(expect.arrayContaining(["Акты сверки", "SAP"]));
    expect(match.conditions).toEqual([
      { kind: "years", years: 3, ownMonths: 24, isMet: false },
      { kind: "education", isMet: false },
      { kind: "language", language: { ru: "Английский", ky: "Англисче" }, isMet: false },
    ]);
    expect(match.conditions.map(describeCondition)).toEqual([
      { label: "Опыт от 3 лет", note: "в резюме 2 года" },
      { label: "Высшее образование", note: "раздел пуст" },
      { label: "Английский язык", note: "не указан в резюме" },
    ]);
    expect(match.score).toBeGreaterThan(0);
    expect(match.score).toBeLessThan(100);
  });

  it("не считает требованиями обычный текст", () => {
    expect(matchVacancy(resume, vacancyOf("Добрый день, всем привет")).score).toBeNull();
  });

  it("не путает возраст со стажем и кухню с языком", () => {
    const { conditions } = matchVacancy(resume, vacancyOf("Возраст от 25 лет. Русская кухня"));
    expect(conditions).toEqual([]);
  });
});

describe("matchVacancy на двух языках", () => {
  const resume: Resume = {
    ...createResume("Ашпозчу", "ky"),
    skills: ["Меню түзүү"],
    languages: [createLanguage("Кыргызча"), createLanguage("Орусча")],
  };

  it("сравнивает кыргызское резюме с русской вакансией", () => {
    const { found, missing, conditions } = matchVacancy(
      resume,
      vacancyOf("Нужны: составление меню, знание санитарных норм. Знание русского языка."),
    );
    expect(found).toEqual(["Меню түзүү"]);
    expect(missing).toEqual(["Санитардык нормалар"]);
    expect(conditions).toEqual([expect.objectContaining({ kind: "language", isMet: true })]);
  });

  it("понимает условия, написанные по-кыргызски", () => {
    const { conditions } = matchVacancy(
      resume,
      vacancyOf(`Кыргызстандагы ресторанга ашпозчу керек.
        3 жылдан кем эмес тажрыйба, жогорку билим.
        Кыргыз жана орус тилдерин билүү. Курагы 25 жаштан.`),
    );
    expect(conditions).toEqual([
      { kind: "years", years: 3, ownMonths: 0, isMet: false },
      { kind: "education", isMet: false },
      expect.objectContaining({ language: { ru: "Кыргызский", ky: "Кыргызча" }, isMet: true }),
      expect.objectContaining({ language: { ru: "Русский", ky: "Орусча" }, isMet: true }),
    ]);
  });

  it("Кыргызстан в тексте это не требование знать язык", () => {
    expect(matchVacancy(resume, vacancyOf("Кыргызстан боюнча иш сапар, англис тили")).conditions).toHaveLength(1);
  });
});

it("выбирает для вакансии самое подходящее резюме", () => {
  const cook = { ...createResume("Повар"), skills: ["Составление меню"] };
  const driver = createResume("Водитель");
  const vacancy = createVacancy({ position: "Су-шеф", description: "Нужно составление меню" });
  expect(pickResume([driver, cook], vacancy)).toBe(cook);
  expect(pickResume([], vacancy)).toBeUndefined();
});
