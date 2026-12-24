import clsx from "clsx";
import { Check, ListChecks, Palette, Plus, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { countSectionEntries, getSectionIds, getSectionTitle } from "@/entities/resume";
import { useEditor, type EditorView } from "../EditorContext";
import { editorText } from "../messages";
import { getSectionIcon } from "../sectionIcons";
import { AddSectionDialog } from "./AddSectionDialog";

const itemClass =
  "flex h-8 shrink-0 items-center gap-2 rounded-lg px-2.5 text-left whitespace-nowrap transition-colors pointer-coarse:h-10";
const idleClass = "text-frame-text hover:bg-frame-raised hover:text-white";
const activeClass = "bg-marker font-medium text-ink";

/** Разделы резюме. На большом экране колонка слева, на телефоне лента под шапкой. */
export function SectionNav() {
  const t = editorText();
  const { resume, review } = useEditor();
  const [isAdding, setIsAdding] = useState(false);

  return (
    <nav
      aria-label={t.sections}
      className="on-frame flex shrink-0 gap-0.5 overflow-x-auto bg-frame px-2 pb-1.5 [scrollbar-width:none] lg:w-52 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:py-2"
    >
      {getSectionIds(resume).map((id) => (
        <NavItem
          key={id}
          view={id}
          icon={getSectionIcon(id)}
          title={getSectionTitle(resume, id)}
          isDone={countSectionEntries(resume, id) > 0}
        />
      ))}
      <button type="button" className={clsx(itemClass, idleClass)} onClick={() => setIsAdding(true)}>
        <Plus size={16} aria-hidden />
        {t.addSection}
      </button>

      <div className="mt-auto flex flex-col gap-0.5 border-t border-frame-raised pt-2 max-lg:hidden">
        <NavItem view="design" icon={Palette} title={t.design} />
        <NavItem view="check" icon={ListChecks} title={t.check} note={`${review.score}%`} />
      </div>
      {isAdding && <AddSectionDialog onClose={() => setIsAdding(false)} />}
    </nav>
  );
}

interface NavItemProps {
  view: EditorView;
  icon: LucideIcon;
  title: string;
  isDone?: boolean;
  note?: string;
}

function NavItem({ view, icon: Icon, title, isDone = false, note }: NavItemProps) {
  const { view: openView, open } = useEditor();
  const ref = useRef<HTMLButtonElement>(null);
  const isActive = view === openView;

  useEffect(() => {
    if (isActive) {
      ref.current?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }, [isActive]);

  return (
    <button
      ref={ref}
      type="button"
      aria-current={isActive || undefined}
      className={clsx(itemClass, isActive ? activeClass : idleClass)}
      onClick={() => open(view)}
    >
      <Icon size={16} className="shrink-0" aria-hidden />
      <span className="truncate lg:flex-1" title={title}>
        {title}
      </span>
      {isDone && <Check size={14} className="shrink-0" role="img" aria-label={editorText().filled} />}
      {note && <span className="text-[13px] tabular-nums">{note}</span>}
    </button>
  );
}
