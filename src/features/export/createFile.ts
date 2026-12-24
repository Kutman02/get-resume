import { buildDocument, DOCUMENT_LABELS, renderText, TEMPLATES } from "@/document";
import type { Resume } from "@/entities/resume";
import { toFileName } from "@/shared/lib/files";

/** Готовые файлы резюме. Тяжёлые модули PDF и Word загружаются только здесь, по нажатию. */

const nameFile = (resume: Resume, extension: string) =>
  `${toFileName(`${DOCUMENT_LABELS[resume.design.language].fileName} ${resume.contacts.fullName}`)}.${extension}`;

export async function createPdf(resume: Resume): Promise<File> {
  const { renderPdf } = await import("@/document/renderers/pdf");
  const blob = await renderPdf(buildDocument(resume), TEMPLATES[resume.design.template]);
  return new File([blob], nameFile(resume, "pdf"), { type: "application/pdf" });
}

export async function createWord(resume: Resume): Promise<File> {
  const { renderWord } = await import("@/document/renderers/word");
  const blob = await renderWord(buildDocument(resume), resume.design.font);
  return new File([blob], nameFile(resume, "docx"), { type: blob.type });
}

export const createText = (resume: Resume): string => renderText(buildDocument(resume));
