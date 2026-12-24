import clsx from "clsx";
import { Eye, Palette, PenLine } from "lucide-react";

export type MobileTab = "fill" | "design" | "preview";

const TABS = [
  { id: "fill", label: "Заполнить", icon: PenLine },
  { id: "design", label: "Оформить", icon: Palette },
  { id: "preview", label: "Посмотреть", icon: Eye },
] as const;

interface MobileTabsProps {
  active: MobileTab;
  onChange: (tab: MobileTab) => void;
}

/** Нижняя панель на телефоне и планшете. */
export function MobileTabs({ active, onChange }: MobileTabsProps) {
  return (
    <nav
      aria-label="Режим"
      className="flex shrink-0 border-t border-line bg-panel pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-current={active === id || undefined}
          className={clsx(
            "flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs",
            active === id ? "font-semibold text-primary" : "text-muted",
          )}
          onClick={() => onChange(id)}
        >
          <span
            className={clsx(
              "flex h-6 w-12 items-center justify-center rounded-full transition-colors",
              active === id && "bg-marker text-ink",
            )}
          >
            <Icon size={18} aria-hidden />
          </span>
          {label}
        </button>
      ))}
    </nav>
  );
}
