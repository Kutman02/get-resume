import { Plus } from "lucide-react";

interface SuggestionChipsProps {
  items: readonly string[];
  onPick: (item: string) => void;
}

/** Готовые варианты, которые добавляются одним нажатием. */
export function SuggestionChips({ items, onPick }: SuggestionChipsProps) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <button
            type="button"
            className="flex items-center gap-1 rounded-md border border-dashed border-muted/50 py-1 pr-2.5 pl-1.5 text-left text-[13px] transition-colors hover:border-primary hover:bg-field hover:text-primary pointer-coarse:py-2"
            onClick={() => onPick(item)}
          >
            <Plus size={14} className="shrink-0" aria-hidden />
            {item}
          </button>
        </li>
      ))}
    </ul>
  );
}
