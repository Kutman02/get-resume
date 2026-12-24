import { buildDocument, TEMPLATES } from "@/document";
import type { Resume } from "@/entities/resume";
import { downloadBlob, toFileName } from "@/shared/lib/files";

/** Собирает PDF в браузере и отдаёт его на скачивание. Модуль PDF загружается только здесь. */
export async function exportResume(resume: Resume): Promise<void> {
  const { renderPdf } = await import("@/document/renderers/pdf");
  const blob = await renderPdf(buildDocument(resume), TEMPLATES[resume.design.template]);
  downloadBlob(blob, `${toFileName(`Резюме ${resume.contacts.fullName}`)}.pdf`);
}
