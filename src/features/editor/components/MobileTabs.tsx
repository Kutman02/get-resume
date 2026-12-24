import clsx from "clsx";
import { Eye, ListChecks, Palette, PenLine } from "lucide-react";
import type { EditorTool } from "../EditorContext";
import { editorText } from "../messages";

export type MobileTab = "fill" | "preview" | EditorTool;

const TABS = [
  { id: "fill", icon: PenLine },
  { id: "design", icon: Palette },
  { id: "check", icon: ListChecks },
  { id: "preview", icon: Eye },
] as const;

interface MobileTabsProps {
  active: MobileTab;
  onChange: (tab: MobileTab) => void;
}

/** Нижняя панель на телефоне и планшете. */
export function MobileTabs({ active, onChange }: MobileTabsProps) {
  const t = editorText();
  return (
    <nav
      aria-label={t.mode}
      className="flex shrink-0 border-t border-line bg-panel pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {TABS.map(({ id, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-current={active === id || undefined}
          className={clsx(
            "flex h-13 flex-1 flex-col items-center justify-center gap-0.5 text-xs",
            active === id ? "font-semibold text-primary" : "text-muted",
          )}
          onClick={() => onChange(id)}
        >
          <span
            className={clsx(
              "flex h-6 w-11 items-center justify-center rounded-full transition-colors",
              active === id && "bg-marker text-ink",
            )}
          >
            <Icon size={18} aria-hidden />
          </span>
          {t.tabs[id]}
        </button>
      ))}
    </nav>
  );
}
