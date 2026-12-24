import { X } from "lucide-react";
import { createLanguage, type LanguageLevel } from "@/entities/resume";
import { IconButton, SelectField, SuggestionChips, TextField } from "@/shared/ui";
import { useListField } from "../useListField";

const LEVELS: { value: LanguageLevel; label: string }[] = [
  { value: "beginner", label: "Начальный (A1–A2)" },
  { value: "intermediate", label: "Средний (B1)" },
  { value: "upper", label: "Выше среднего (B2)" },
  { value: "fluent", label: "Свободный (C1–C2)" },
  { value: "native", label: "Родной" },
];

const COMMON_LANGUAGES = [
  "Кыргызский",
  "Русский",
  "Английский",
  "Турецкий",
  "Узбекский",
  "Казахский",
  "Китайский",
  "Корейский",
  "Немецкий",
];

export function LanguagesSection() {
  const { items, add, change, remove } = useListField(
    (current) => current.languages,
    (current, languages) => ({ ...current, languages }),
  );
  const unused = COMMON_LANGUAGES.filter((name) => !items.some((item) => item.name === name));

  return (
    <div className="space-y-5">
      <ul className="space-y-3 empty:hidden">
        {items.map((item, index) => (
          <li key={item.id} className="flex items-end gap-2">
            <TextField
              label="Язык"
              className="flex-1"
              value={item.name}
              onChange={(name) => change(item.id, { name })}
            />
            <SelectField
              label="Уровень"
              className="flex-1"
              value={item.level}
              onChange={(level) => change(item.id, { level: level as LanguageLevel })}
            >
              {LEVELS.map((level) => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </SelectField>
            <IconButton
              icon={X}
              label={`Удалить язык: ${item.name}`}
              className="mb-1 pointer-coarse:mb-0"
              onClick={() => remove(index, "Язык удалён")}
            />
          </li>
        ))}
      </ul>
      <div>
        <p className="mb-1.5 text-[13px] text-muted">Какими языками вы владеете?</p>
        <SuggestionChips
          items={[...unused, "Другой язык"]}
          onPick={(name) => add(createLanguage(name === "Другой язык" ? "" : name))}
        />
      </div>
    </div>
  );
}
