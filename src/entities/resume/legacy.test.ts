import { afterEach, expect, it } from "vitest";
import { readLegacyResumes } from "./legacy";

afterEach(() => localStorage.clear());

it("переносит резюме из прежней версии приложения", () => {
  localStorage.setItem(
    "geneResume_saved_templates",
    JSON.stringify([
      {
        id: "old",
        updatedAt: "2025-01-02T03:04:05.000Z",
        data: {
          fullName: "Айгүл",
          role: "Повар",
          phone: "+996",
          skills: ["Выпечка"],
          experiences: [{ jobTitle: "Повар", company: "Кафе", startDate: "2020-03-01", endDate: "" }],
          projects: [{ name: "Меню", technologies: ["Excel"] }],
        },
      },
    ]),
  );
  const [resume] = readLegacyResumes();
  expect(resume?.id).toBe("old");
  expect(resume?.contacts).toMatchObject({ fullName: "Айгүл", position: "Повар" });
  expect(resume?.experience[0]).toMatchObject({ position: "Повар", start: "2020-03" });
  expect(resume?.extras[0]?.items[0]?.description).toBe("Технологии: Excel");
});

it("не падает на повреждённой записи", () => {
  localStorage.setItem("geneResume_saved_templates", "{не json");
  expect(readLegacyResumes()).toEqual([]);
});
