import { Copy, Mail, WandSparkles } from "lucide-react";
import { useState } from "react";
import { DOCUMENT_LABELS } from "@/document";
import { DOCUMENT_LANGUAGES, type DocumentLanguage, type Resume } from "@/entities/resume";
import { getVacancyTitle, vacancyStore, type Vacancy } from "@/entities/vacancy";
import { Button, KyrgyzLetters, Segmented, showToast, TextArea } from "@/shared/ui";
import { composeLetter } from "../letter/composeLetter";
import type { Match } from "../match/matchVacancy";
import { vacanciesText } from "./messages";

interface LetterTabProps {
  resume: Resume;
  vacancy: Vacancy;
  match: Match;
}

/** Сопроводительное письмо: собирается из резюме и вакансии, дальше его правят как обычный текст. */
export function LetterTab({ resume, vacancy, match }: LetterTabProps) {
  const t = vacanciesText().letter;
  const [language, setLanguage] = useState<DocumentLanguage>(resume.design.language);
  const [length, setLength] = useState<"short" | "full">("full");
  const { letter } = vacancy;
  const setLetter = (next: string) =>
    vacancyStore.update(vacancy.id, (current) => ({ ...current, letter: next }));

  function compose() {
    setLetter(composeLetter(resume, vacancy, match, { language, isShort: length === "short" }));
    if (!letter.trim()) return;
    showToast({
      message: t.composedAgain,
      action: { label: t.restorePrevious, onClick: () => setLetter(letter) },
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(letter);
      showToast({ message: t.copied });
    } catch {
      showToast({ tone: "error", message: t.notCopied });
    }
  }

  const mailto = `mailto:?subject=${encodeURIComponent(getVacancyTitle(vacancy))}&body=${encodeURIComponent(letter)}`;

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Segmented
          label={t.language}
          value={language}
          options={DOCUMENT_LANGUAGES.map((value) => ({
            value,
            label: DOCUMENT_LABELS[value].name,
          }))}
          onChange={setLanguage}
        />
        <Segmented
          label={t.length}
          value={length}
          options={[
            { value: "short", label: t.short },
            { value: "full", label: t.full },
          ]}
          onChange={setLength}
        />
      </div>
      <Button variant={letter ? "outline" : "primary"} onClick={compose}>
        <WandSparkles size={16} aria-hidden />
        {letter ? t.composeAgain : t.compose}
      </Button>
      {letter !== "" && (
        <>
          <TextArea
            label={t.text}
            rows={14}
            value={letter}
            onChange={setLetter}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary" onClick={() => void copy()}>
              <Copy size={16} aria-hidden />
              {t.copy}
            </Button>
            <Button onClick={() => window.open(mailto, "_self")}>
              <Mail size={16} aria-hidden />
              {t.openMail}
            </Button>
            {language === "ky" && <KyrgyzLetters />}
          </div>
        </>
      )}
    </div>
  );
}
