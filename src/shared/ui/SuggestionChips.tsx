import { Plus } from "lucide-react";
import { useState } from "react";
import { uiText } from "./messages";

interface SuggestionChipsProps {
  items: readonly string[];
  onPick: (item: string) => void;
  /** Сколько показать сразу. Остальные откроет кнопка «Ещё». */
  limit?: number;
}

/** Готовые варианты, которые добавляются одним нажатием. */
export function SuggestionChips({ items, onPick, limit = Infinity }: SuggestionChipsProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shown = isExpanded ? items : items.slice(0, limit);
  const hiddenCount = items.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((item) => (
        <li key={item}>
          <button
            type="button"
            className="flex items-center gap-1 rounded-md border border-dashed border-muted/50 py-0.5 pr-2 pl-1 text-left text-[13px] transition-colors hover:border-primary hover:bg-field hover:text-primary pointer-coarse:py-2"
            onClick={() => onPick(item)}
          >
            <Plus size={14} className="shrink-0" aria-hidden />
            {item}
          </button>
        </li>
      ))}
      {hiddenCount > 0 && (
        <li>
          <button
            type="button"
            className="rounded-md px-1.5 py-0.5 text-[13px] font-medium text-primary hover:bg-field pointer-coarse:py-2"
            onClick={() => setIsExpanded(true)}
          >
            {uiText().more(hiddenCount)}
          </button>
        </li>
      )}
    </ul>
  );
}
