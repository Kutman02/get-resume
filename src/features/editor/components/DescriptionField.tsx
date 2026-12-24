import { SuggestionChips, TextArea } from "@/shared/ui";

interface DescriptionFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Готовые строки под должность. Уже добавленные скрываются. */
  suggestions?: readonly string[];
}

/** Описание списком: каждая строка станет отдельным пунктом. */
export function DescriptionField({
  label,
  value,
  onChange,
  placeholder,
  suggestions = [],
}: DescriptionFieldProps) {
  const unused = suggestions.filter((item) => !value.includes(item));
  return (
    <div>
      <TextArea
        label={label}
        hint="Каждая новая строка станет отдельным пунктом."
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {unused.length > 0 && (
        <div className="mt-3">
          <p className="mb-1.5 text-[13px] text-muted">Добавить готовую строку:</p>
          <SuggestionChips
            items={unused}
            onPick={(item) => onChange(value.trim() ? `${value.trimEnd()}\n${item}` : item)}
          />
        </div>
      )}
    </div>
  );
}
