import { useState } from "react";
import { getMissingEssentials, type Resume } from "@/entities/resume";
import { Button, Dialog, showToast } from "@/shared/ui";
import { exportResume } from "./exportResume";

/**
 * Кнопка «Скачать PDF» для любой страницы: download(resume) запускает скачивание,
 * dialog нужно отрисовать на странице, он спросит, если в резюме нет имени или связи.
 */
export function useResumeDownload(onFillContacts: (resume: Resume) => void) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [questioned, setQuestioned] = useState<Resume | null>(null);

  async function run(resume: Resume) {
    setQuestioned(null);
    setIsDownloading(true);
    try {
      await exportResume(resume);
      showToast({ message: "PDF скачан" });
    } catch (error) {
      console.error(error);
      showToast({
        tone: "error",
        message: "PDF не собрался. Проверьте интернет и повторите.",
        action: { label: "Повторить", onClick: () => void run(resume) },
      });
    } finally {
      setIsDownloading(false);
    }
  }

  function download(resume: Resume) {
    if (getMissingEssentials(resume).length > 0) setQuestioned(resume);
    else void run(resume);
  }

  const dialog = questioned && (
    <Dialog title="В резюме не хватает контактов" onClose={() => setQuestioned(null)}>
      <p className="mb-5 text-muted">
        Укажите {getMissingEssentials(questioned).join(", ")}: иначе работодатель не сможет с вами
        связаться.
      </p>
      <div className="flex flex-wrap justify-end gap-2">
        <Button onClick={() => void run(questioned)}>Скачать как есть</Button>
        <Button
          variant="primary"
          onClick={() => {
            setQuestioned(null);
            onFillContacts(questioned);
          }}
        >
          Заполнить контакты
        </Button>
      </div>
    </Dialog>
  );

  return { download, isDownloading, dialog };
}
