import clsx from "clsx";
import { Check, Palette, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { countSectionEntries, getSectionIds, getSectionTitle } from "@/entities/resume";
import { useEditor } from "../EditorContext";
import { AddSectionDialog } from "./AddSectionDialog";

const itemClass =
  "flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-left whitespace-nowrap transition-colors pointer-coarse:h-10";
const idleClass = "text-frame-text hover:bg-frame-raised hover:text-white";
const activeClass = "bg-marker font-medium text-ink";

/** Разделы резюме. На большом экране колонка слева, на телефоне лента под шапкой. */
export function SectionNav() {
  const { resume, view, open } = useEditor();
  const [isAdding, setIsAdding] = useState(false);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [view]);

  return (
    <nav
      aria-label="Разделы резюме"
      className="on-frame flex shrink-0 gap-1 overflow-x-auto bg-frame px-3 pb-2 [scrollbar-width:none] lg:w-56 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:py-3"
    >
      {getSectionIds(resume).map((id) => {
        const count = countSectionEntries(resume, id);
        const isActive = id === view;
        return (
          <button
            key={id}
            ref={isActive ? activeRef : undefined}
            type="button"
            aria-current={isActive || undefined}
            className={clsx(itemClass, isActive ? activeClass : idleClass)}
            onClick={() => open(id)}
          >
            <span className="truncate lg:flex-1">{getSectionTitle(resume, id)}</span>
            {count > 0 && (
              <Check size={16} className="shrink-0" role="img" aria-label="заполнено" />
            )}
          </button>
        );
      })}
      <button
        type="button"
        className={clsx(itemClass, idleClass)}
        onClick={() => setIsAdding(true)}
      >
        <Plus size={16} aria-hidden />
        Добавить раздел
      </button>
      <button
        type="button"
        aria-current={view === "design" || undefined}
        className={clsx(
          itemClass,
          "max-lg:hidden lg:mt-auto",
          view === "design" ? activeClass : idleClass,
        )}
        onClick={() => open("design")}
      >
        <Palette size={16} aria-hidden />
        Оформление
      </button>
      {isAdding && <AddSectionDialog onClose={() => setIsAdding(false)} />}
    </nav>
  );
}
