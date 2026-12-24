import { findProfession, getSuggestionLanguage } from "@/features/suggestions";
import { Button, TextArea } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { sectionText } from "./messages";

export function SummarySection() {
  const t = sectionText().summary;
  const { resume, update } = useEditor();
  const setSummary = (summary: string) => update((current) => ({ ...current, summary }));
  const language = getSuggestionLanguage(resume.design.language);
  const example = findProfession(resume.contacts.position)[language].summary;

  return (
    <div className="space-y-3">
      <TextArea
        label={t.label}
        hint={t.hint}
        rows={6}
        value={resume.summary}
        onChange={setSummary}
      />
      {!resume.summary.trim() && (
        <div className="border-l-4 border-marker pl-3">
          <p className="mb-2 text-muted">{example}</p>
          <Button onClick={() => setSummary(example)}>{t.useExample}</Button>
        </div>
      )}
    </div>
  );
}
