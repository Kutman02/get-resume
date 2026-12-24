import { useDeferredValue, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { DOCUMENT_LABELS } from "@/document";
import {
  createResume,
  DOCUMENT_LANGUAGES,
  resumeStore,
  useResumes,
  type DocumentLanguage,
} from "@/entities/resume";
import { LoadBackupButton } from "@/features/backup";
import { Sheet } from "@/features/preview";
import {
  getSuggestionLanguage,
  searchPositions,
  translatePhrase,
  translateResume,
} from "@/features/suggestions";
import { getLanguage } from "@/shared/i18n";
import { BrandNote, Button, Checkbox, ComboboxInput, Segmented } from "@/shared/ui";
import { startText } from "./messages";
import { PositionBrowser } from "./PositionBrowser";

/** Один вопрос вместо выбора направления: лист справа сразу подстраивается под ответ. */
export function StartScreen() {
  const t = startText();
  const navigate = useNavigate();
  const [position, setPosition] = useState("");
  /** null: язык резюме следует за языком приложения. */
  const [chosenLanguage, setChosenLanguage] = useState<DocumentLanguage | null>(null);
  const [isCopyingPerson, setIsCopyingPerson] = useState(true);
  const lastPerson = useResumes()
    .filter((resume) => resume.contacts.fullName.trim())
    .toSorted((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
  const person = isCopyingPerson ? lastPerson : undefined;

  const language = chosenLanguage ?? getLanguage();
  const suggestionLanguage = getSuggestionLanguage(language);
  // Должность уже написали, а потом сменили язык: переводим её прямо в поле.
  const [positionLanguage, setPositionLanguage] = useState(suggestionLanguage);
  if (positionLanguage !== suggestionLanguage) {
    setPositionLanguage(suggestionLanguage);
    setPosition(translatePhrase(position, suggestionLanguage));
  }

  // «Повар» в кыргызском резюме станет «Ашпозчу», даже если написать его по-русски.
  const shownPosition = translatePhrase(position, suggestionLanguage);
  const samplePosition = useDeferredValue(shownPosition);
  const sample = useMemo(
    () => translateResume(createResume(samplePosition, language, person), suggestionLanguage),
    [samplePosition, language, person, suggestionLanguage],
  );

  function start(event: FormEvent) {
    event.preventDefault();
    const resume = translateResume(
      createResume(shownPosition, language, person),
      suggestionLanguage,
    );
    resumeStore.add(resume);
    navigate(`/resume/${resume.id}/${person ? "summary" : "contacts"}`);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
      <div className="bg-panel px-5 py-6 sm:px-8 lg:flex lg:w-[30rem] lg:shrink-0 lg:flex-col lg:overflow-y-auto">
        <form className="lg:mt-[min(6vh,3rem)]" onSubmit={start}>
          <h1 className="text-2xl leading-8 font-semibold text-balance">
            <label htmlFor="position">{t.question}</label>
          </h1>
          <p className="mt-1 mb-3.5 text-muted">{t.hint}</p>
          <div className="flex gap-2">
            <div className="flex-1">
              <ComboboxInput
                id="position"
                autoFocus
                autoComplete="off"
                placeholder={t.placeholder}
                className="h-11"
                getOptions={(text) => searchPositions(text, suggestionLanguage)}
                value={position}
                onChange={setPosition}
              />
            </div>
            <Button type="submit" variant="primary" className="h-11! px-4">
              {t.create}
            </Button>
          </div>
          <div className="mt-3">
            <Segmented
              label={t.resumeLanguage}
              value={language}
              options={DOCUMENT_LANGUAGES.map((value) => ({
                value,
                label: DOCUMENT_LABELS[value].name,
              }))}
              onChange={setChosenLanguage}
            />
          </div>
          {lastPerson && (
            <div className="mt-2">
              <Checkbox
                label={t.copyPerson(lastPerson.contacts.fullName.trim())}
                checked={isCopyingPerson}
                onChange={setIsCopyingPerson}
              />
            </div>
          )}
          <PositionBrowser
            language={suggestionLanguage}
            value={shownPosition}
            onPick={setPosition}
          />
        </form>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 lg:mt-auto">
          <p className="min-w-52 flex-1 text-[13px] leading-[1.15rem] text-muted">
            <BrandNote />
            {t.privacy}
          </p>
          <LoadBackupButton />
        </div>
      </div>

      <div className="flex-1 px-5 py-6 sm:px-8 lg:overflow-y-auto">
        <div className="mx-auto max-w-2xl" aria-hidden>
          <Sheet resume={sample} showExamples activeSection="contacts" />
        </div>
      </div>
    </div>
  );
}
