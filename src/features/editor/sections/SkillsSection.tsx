import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { findProfession, PROFESSIONS } from "@/features/suggestions";
import { Button, SelectField, SuggestionChips, TextField } from "@/shared/ui";
import { useEditor } from "../EditorContext";

export function SkillsSection() {
  const { resume, update } = useEditor();
  const { skills } = resume;
  const [draft, setDraft] = useState("");
  const [professionId, setProfessionId] = useState(
    () => findProfession(resume.contacts.position).id,
  );
  const profession = PROFESSIONS.find((item) => item.id === professionId);
  const suggestions = profession?.skills.filter((skill) => !skills.includes(skill)) ?? [];

  /** Принимает и один навык, и список через запятую, вставленный из другого резюме. */
  function addSkills(text: string) {
    const added = text
      .split(/[,;\n]/)
      .map((skill) => skill.trim())
      .filter(Boolean);
    update((current) => ({ ...current, skills: [...new Set([...current.skills, ...added])] }));
  }

  function removeSkill(skill: string) {
    update((current) => ({
      ...current,
      skills: current.skills.filter((item) => item !== skill),
    }));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    addSkills(draft);
    setDraft("");
  }

  return (
    <div className="space-y-5">
      <form className="flex items-end gap-2" onSubmit={submit}>
        <TextField
          label="Навык"
          placeholder="Можно сразу несколько через запятую"
          enterKeyHint="done"
          className="flex-1"
          value={draft}
          onChange={setDraft}
        />
        <Button type="submit" className="h-10" disabled={!draft.trim()}>
          Добавить
        </Button>
      </form>

      {skills.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Ваши навыки">
          {skills.map((skill) => (
            <li
              key={skill}
              className="flex items-center rounded-md bg-primary pl-2.5 text-[13px] text-white"
            >
              {skill}
              <button
                type="button"
                aria-label={`Удалить навык: ${skill}`}
                className="rounded-md p-1.5 hover:bg-white/20 pointer-coarse:p-2.5"
                onClick={() => removeSkill(skill)}
              >
                <X size={14} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div>
        <SelectField
          label="Подсказки по сфере"
          className="mb-3"
          value={professionId}
          onChange={setProfessionId}
        >
          {PROFESSIONS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </SelectField>
        <SuggestionChips items={suggestions} onPick={addSkills} />
      </div>
    </div>
  );
}
