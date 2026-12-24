import { findProfession } from "@/features/suggestions";
import { Button, TextArea } from "@/shared/ui";
import { useEditor } from "../EditorContext";

export function SummarySection() {
  const { resume, update } = useEditor();
  const setSummary = (summary: string) => update((current) => ({ ...current, summary }));
  const example = findProfession(resume.contacts.position).summary;

  return (
    <div className="space-y-5">
      <TextArea
        label="Коротко о вас"
        hint="Хватит 2–4 предложений: сколько лет опыта, что умеете лучше всего, что ищете."
        rows={7}
        value={resume.summary}
        onChange={setSummary}
      />
      {!resume.summary.trim() && (
        <div className="border-l-4 border-marker pl-4">
          <p className="mb-3 text-muted">{example}</p>
          <Button onClick={() => setSummary(example)}>Взять за основу и поправить</Button>
        </div>
      )}
    </div>
  );
}
