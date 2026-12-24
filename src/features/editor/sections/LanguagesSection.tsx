import { X } from "lucide-react";
import { createLanguage, LANGUAGE_LEVELS, type LanguageLevel } from "@/entities/resume";
import { getSuggestionLanguage, LANGUAGES, searchLanguages } from "@/features/suggestions";
import { Combobox, IconButton, SelectField, SuggestionChips } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { useListField } from "../useListField";
import { sectionText } from "./messages";

export function LanguagesSection() {
  const t = sectionText().languages;
  const { resume } = useEditor();
  const language = getSuggestionLanguage(resume.design.language);
  const { items, add, change, remove } = useListField(
    (current) => current.languages,
    (current, languages) => ({ ...current, languages }),
  );
  const unused = LANGUAGES.map((name) => name[language])
    .filter((name) => !items.some((item) => item.name === name))
    .slice(0, 8);

  return (
    <div className="space-y-3">
      <ul className="space-y-2.5 empty:hidden">
        {items.map((item, index) => (
          <li key={item.id} className="flex items-end gap-2">
            <Combobox
              label={t.language}
              className="flex-1"
              getOptions={(text) => searchLanguages(text, language)}
              value={item.name}
              onChange={(name) => change(item.id, { name })}
            />
            <SelectField
              label={t.level}
              className="flex-1"
              value={item.level}
              onChange={(level) => change(item.id, { level: level as LanguageLevel })}
            >
              {LANGUAGE_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {t.levels[level]}
                </option>
              ))}
            </SelectField>
            <IconButton
              icon={X}
              label={t.remove(item.name)}
              className="mb-0.5 pointer-coarse:mb-0"
              onClick={() => remove(index, t.removed)}
            />
          </li>
        ))}
      </ul>
      <div>
        <p className="mb-1.5 text-[13px] text-muted">{t.question}</p>
        <SuggestionChips
          items={[...unused, t.other]}
          onPick={(name) => add(createLanguage(name === t.other ? "" : name))}
        />
      </div>
    </div>
  );
}
