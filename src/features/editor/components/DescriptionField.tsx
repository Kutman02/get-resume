import { SuggestionChips, TextArea } from "@/shared/ui";
import { sectionText } from "../sections/messages";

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
    <div className="space-y-2">
      <TextArea
        label={sectionText().eachLineIsPoint(label)}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {unused.length > 0 && (
        <SuggestionChips
          items={unused}
          onPick={(item) => onChange(value.trim() ? `${value.trimEnd()}\n${item}` : item)}
        />
      )}
    </div>
  );
}
