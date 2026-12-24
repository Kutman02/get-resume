import clsx from "clsx";

interface Tab<T extends string> {
  id: T;
  label: string;
  note?: string;
  className?: string;
}

interface TabsProps<T extends string> {
  label: string;
  active: T;
  tabs: Tab<T>[];
  onChange: (id: T) => void;
}

/** Вкладки над содержимым. */
export function Tabs<T extends string>({ label, active, tabs, onChange }: TabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex shrink-0 overflow-x-auto border-b border-line bg-panel px-2 [scrollbar-width:none] sm:gap-1 sm:px-4"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === active}
          className={clsx(
            "-mb-px h-10 shrink-0 border-b-3 px-2 whitespace-nowrap transition-colors max-sm:text-sm pointer-coarse:h-12",
            tab.id === active
              ? "border-primary font-medium"
              : "border-transparent text-muted hover:text-ink",
            tab.className,
          )}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          {tab.note && <span className="ml-1.5 tabular-nums max-sm:hidden">{tab.note}</span>}
        </button>
      ))}
    </div>
  );
}
