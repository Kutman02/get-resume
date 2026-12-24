import { expect, it } from "vitest";
import { parseResume } from "./store";

it("из повреждённой записи сохраняет всё, что можно прочитать", () => {
  const resume = parseResume({
    id: "a",
    contacts: { fullName: "Айгүл", phone: 996 },
    skills: ["Пошив"],
    design: { template: "нет такого", accent: "#12ab34" },
  });
  expect(resume?.contacts).toMatchObject({ fullName: "Айгүл", phone: "", photo: null });
  expect(resume?.skills).toEqual(["Пошив"]);
  expect(resume?.design).toMatchObject({ template: "strict", accent: "#12ab34" });
});

it("открывает запись, в которой нет целого блока", () => {
  const resume = parseResume({ id: "a", contacts: { fullName: "Айгүл" } });
  expect(resume?.contacts.fullName).toBe("Айгүл");
  expect(resume?.design.template).toBe("strict");
});

it("не принимает то, что не похоже на резюме", () => {
  expect(parseResume("текст")).toBeNull();
  expect(parseResume(null)).toBeNull();
});
