import { buildDocument, measureOffscreen, paginate, TEMPLATES } from "@/document";
import type { Design, Resume } from "@/entities/resume";

/** Сколько страниц займёт резюме в файле. Серые примеры не считаются. */
export function countPages(resume: Resume): Promise<number> {
  const template = TEMPLATES[resume.design.template];
  return measureOffscreen(buildDocument(resume), template, (sheet) =>
    paginate(sheet, template.marginY).pageCount,
  );
}

/** От самых незаметных изменений к самым заметным. Шаблон и цвет человека не трогаем. */
const ATTEMPTS: Partial<Design>[] = [
  { density: "normal" },
  { density: "compact" },
  { font: "condensed" },
  { font: "condensed", density: "compact" },
];

/** Подбирает размер текста и шрифт, при которых всё помещается на одну страницу. */
export async function fitToOnePage(resume: Resume): Promise<Design | null> {
  for (const attempt of ATTEMPTS) {
    const design = { ...resume.design, ...attempt };
    if ((await countPages({ ...resume, design })) === 1) return design;
  }
  return null;
}
