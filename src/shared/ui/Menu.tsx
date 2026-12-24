import clsx from "clsx";
import { EllipsisVertical, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "./IconButton";

export interface MenuAction {
  label: string;
  icon: LucideIcon;
  onSelect: () => void;
  isDanger?: boolean;
}

/** Кнопка «ещё» со списком действий. */
export function Menu({ label, actions }: { label: string; actions: MenuAction[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className="relative">
      <IconButton
        icon={EllipsisVertical}
        label={label}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      />
      {isOpen && (
        <ul className="absolute right-0 bottom-full z-20 mb-1 w-48 rounded-lg border border-line bg-panel p-1">
          {actions.map(({ label: text, icon: Icon, onSelect, isDanger }) => (
            <li key={text}>
              <button
                type="button"
                className={clsx(
                  "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left hover:bg-field",
                  isDanger && "text-danger",
                )}
                onClick={() => {
                  setIsOpen(false);
                  onSelect();
                }}
              >
                <Icon size={16} aria-hidden />
                {text}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
