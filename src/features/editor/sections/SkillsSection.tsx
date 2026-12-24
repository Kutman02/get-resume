import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { addSkills, type Resume } from "@/entities/resume";
import {
  findProfession,
  getSuggestionLanguage,
  INDUSTRIES,
  PROFESSIONS,
  searchSkills,
  translatePhrase,
} from "@/features/suggestions";
import { getLanguage } from "@/shared/i18n";
import { Button, Combobox, SelectField, SuggestionChips } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { sectionText } from "./messages";

const removeSkill = (resume: Resume, skill: string): Resume => ({
  ...resume,
  skills: resume.skills.filter((item) => item !== skill),
});

export function SkillsSection() {
  const t = sectionText().skills;
  const { resume, update } = useEditor();
  const [draft, setDraft] = useState("");

  function add(text: string) {
    update((current) => addSkills(current, text));
    setDraft("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    add(draft);
  }

  return (
    <div className="space-y-3">
      <form className="flex items-end gap-2" onSubmit={submit}>
        <Combobox
          label={t.label}
          enterKeyHint="done"
          className="flex-1"
          getOptions={(text) => searchSkills(text, getSuggestionLanguage(resume.design.language))}
          onPick={add}
          data-own-undo={draft !== "" || undefined}
          value={draft}
          onChange={setDraft}
        />
        <Button type="submit" className="h-9 pointer-coarse:h-11" disabled={!draft.trim()}>
          {t.add}
        </Button>
      </form>

      {resume.skills.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label={t.yours}>
          {resume.skills.map((skill) => (
            <li
              key={skill}
              className="flex items-center rounded-md bg-primary pl-2 text-[13px] text-white"
            >
              {skill}
              <button
                type="button"
                aria-label={t.remove(skill)}
                className="rounded-md p-1.5 hover:bg-white/20 pointer-coarse:p-2.5"
                onClick={() => update((current) => removeSkill(current, skill))}
              >
                <X size={13} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <SkillSuggestions onPick={add} />
    </div>
  );
}

/** Навыки выбранной сферы. Сфера узнаётся по должности, но её можно сменить. */
function SkillSuggestions({ onPick }: { onPick: (skill: string) => void }) {
  const { resume } = useEditor();
  const language = getSuggestionLanguage(resume.design.language);
  const appLanguage = getLanguage();
  const [professionId, setProfessionId] = useState(
    () => findProfession(resume.contacts.position).id,
  );
  const profession = PROFESSIONS.find((item) => item.id === professionId);
  const own = resume.skills.map((skill) => translatePhrase(skill, language));
  const unused = profession?.[language].skills.filter((skill) => !own.includes(skill)) ?? [];
  const [universal] = PROFESSIONS;

  return (
    <div className="space-y-2">
      <SelectField label={sectionText().skills.field} value={professionId} onChange={setProfessionId}>
        {universal && <option value={universal.id}>{universal[appLanguage].label}</option>}
        {INDUSTRIES.map((industry) => (
          <optgroup key={industry.id} label={industry.label[appLanguage]}>
            {industry.professions.map((item) => (
              <option key={item.id} value={item.id}>
                {item[appLanguage].label}
              </option>
            ))}
          </optgroup>
        ))}
      </SelectField>
      <SuggestionChips key={professionId} items={unused} limit={14} onPick={onPick} />
    </div>
  );
}
