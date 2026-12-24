import clsx from "clsx";
import { EllipsisVertical, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconButton } from "./IconButton";

export interface MenuAction {
  label: string;
  /** Пояснение мелким текстом под названием. */
  hint?: string;
  icon: LucideIcon;
  onSelect: () => void;
  isDanger?: boolean;
}

interface TriggerProps {
  "aria-expanded": boolean;
  onClick: () => void;
}

interface MenuProps {
  label: string;
  actions: MenuAction[];
  /** Куда раскрывается список. */
  placement?: "up" | "down";
  /** Своя кнопка вместо трёх точек. */
  renderTrigger?: (props: TriggerProps) => ReactNode;
}

/** Кнопка со списком действий. */
export function Menu({ label, actions, placement = "up", renderTrigger }: MenuProps) {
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

  const trigger: TriggerProps = {
    "aria-expanded": isOpen,
    onClick: () => setIsOpen((open) => !open),
  };

  return (
    <div ref={rootRef} className="relative">
      {renderTrigger ? (
        renderTrigger(trigger)
      ) : (
        <IconButton icon={EllipsisVertical} label={label} {...trigger} />
      )}
      {isOpen && (
        <ul
          aria-label={label}
          className={clsx(
            "absolute right-0 z-40 min-w-52 rounded-lg border border-line bg-panel p-1 text-ink",
            placement === "up" ? "bottom-full mb-1" : "top-full mt-1",
          )}
        >
          {actions.map(({ label: text, hint, icon: Icon, onSelect, isDanger }) => (
            <li key={text}>
              <button
                type="button"
                className={clsx(
                  "flex w-full items-start gap-2.5 rounded-md px-2.5 py-1.5 text-left hover:bg-field pointer-coarse:py-2.5",
                  isDanger && "text-danger",
                )}
                onClick={() => {
                  setIsOpen(false);
                  onSelect();
                }}
              >
                <Icon size={16} className="mt-0.5 shrink-0" aria-hidden />
                <span className="whitespace-nowrap">
                  {text}
                  {hint && <span className="block text-[13px] text-muted">{hint}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
