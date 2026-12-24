import { useState } from "react";
import { getMissingEssentials, type Resume } from "@/entities/resume";
import { downloadBlob } from "@/shared/lib/files";
import { Button, Dialog, showToast } from "@/shared/ui";
import { createPdf, createText, createWord } from "./createFile";
import { exportText } from "./messages";
import { shareFile } from "./share";

export type ExportFormat = "pdf" | "word" | "text" | "share";

async function run(resume: Resume, format: ExportFormat): Promise<void> {
  const { done } = exportText();
  switch (format) {
    case "pdf": {
      const file = await createPdf(resume);
      downloadBlob(file, file.name);
      return showToast({ message: done.pdf });
    }
    case "word": {
      const file = await createWord(resume);
      downloadBlob(file, file.name);
      return showToast({ message: done.word });
    }
    case "text":
      await navigator.clipboard.writeText(createText(resume));
      return showToast({ message: done.text });
    case "share":
      return shareFile(await createPdf(resume));
  }
}

interface ExportRequest {
  resume: Resume;
  format: ExportFormat;
}

/**
 * Выгрузка резюме с любой страницы: exportResume(resume, "pdf") запускает её,
 * dialog нужно отрисовать на странице, он спросит, если в резюме нет имени или связи.
 */
export function useResumeExport(onFillContacts: (resume: Resume) => void) {
  const t = exportText();
  const [isExporting, setIsExporting] = useState(false);
  const [questioned, setQuestioned] = useState<ExportRequest | null>(null);

  async function start({ resume, format }: ExportRequest) {
    setQuestioned(null);
    setIsExporting(true);
    try {
      await run(resume, format);
    } catch (error) {
      console.error(error);
      showToast({
        tone: "error",
        message: t.failed[format],
        action: { label: t.retry, onClick: () => void start({ resume, format }) },
      });
    } finally {
      setIsExporting(false);
    }
  }

  function exportResume(resume: Resume, format: ExportFormat) {
    if (getMissingEssentials(resume).length > 0) setQuestioned({ resume, format });
    else void start({ resume, format });
  }

  const dialog = questioned && (
    <Dialog title={t.noContacts} onClose={() => setQuestioned(null)}>
      <ul className="mb-5 space-y-1 text-muted">
        {getMissingEssentials(questioned.resume).map((essential) => (
          <li key={essential}>{t.noContactsHint[essential]}</li>
        ))}
      </ul>
      <div className="flex flex-wrap justify-end gap-2">
        <Button onClick={() => void start(questioned)}>{t.continueAnyway}</Button>
        <Button
          variant="primary"
          onClick={() => {
            setQuestioned(null);
            onFillContacts(questioned.resume);
          }}
        >
          {t.fillContacts}
        </Button>
      </div>
    </Dialog>
  );

  return { exportResume, isExporting, dialog };
}
