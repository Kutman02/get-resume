import { useEffect, useMemo, useRef } from "react";
import { getSectionIds, type SectionId } from "@/entities/resume";
import { Sheet, withExamples } from "@/features/preview";
import { Button } from "@/shared/ui";
import { useEditor } from "../EditorContext";

/** Живой лист. Нажатие на любую его часть открывает соответствующий раздел. */
export function PreviewPane({ onSectionOpened }: { onSectionOpened: () => void }) {
  const { resume, view, update, open } = useEditor();
  const paneRef = useRef<HTMLDivElement>(null);
  const activeSection = view === "design" ? undefined : view;
  const hasExamples = useMemo(
    () => withExamples(resume, activeSection).examples.size > 0,
    [resume, activeSection],
  );

  useEffect(() => {
    paneRef.current
      ?.querySelector("[data-active]")
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeSection]);

  const hideExamples = () =>
    update((current) => ({ ...current, visited: getSectionIds(current) }));

  return (
    <div ref={paneRef} className="h-full overflow-y-auto px-3 py-4 sm:px-6">
      <div className="mx-auto max-w-[52rem]">
        {hasExamples && (
          <div className="mb-3 flex items-center justify-between gap-3 text-[13px] text-muted">
            <p>Бледный текст это пример. В PDF он не попадёт.</p>
            <Button variant="quiet" className="h-7! px-2! text-[13px]" onClick={hideExamples}>
              Скрыть пример
            </Button>
          </div>
        )}
        <Sheet
          resume={resume}
          showExamples
          activeSection={activeSection}
          onSectionClick={(section) => {
            open(section as SectionId);
            onSectionOpened();
          }}
        />
      </div>
    </div>
  );
}
