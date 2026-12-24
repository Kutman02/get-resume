import { Search } from "lucide-react";
import { libraryText } from "./messages";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  const label = libraryText().search;
  return (
    <label className="relative block w-full sm:w-64">
      <Search
        size={16}
        className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted"
        aria-hidden
      />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        className="h-9 w-full rounded-lg bg-panel pr-2.5 pl-8 text-base placeholder:text-muted md:text-sm pointer-coarse:h-11"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
