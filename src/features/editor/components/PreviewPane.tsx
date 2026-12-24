import { useEffect, useMemo, useRef, useState } from "react";
import { getSectionIds, type SectionId } from "@/entities/resume";
import { Sheet, withExamples } from "@/features/preview";
import { useElementWidth } from "@/shared/lib/useElementWidth";
import { Button } from "@/shared/ui";
import { isTool, useEditor } from "../EditorContext";
import { editorText } from "../messages";
import { PreviewToolbar } from "./PreviewToolbar";

/** Ширина листа A4 в пикселях при масштабе 100%. */
const SHEET_PX = 794;
const MAX_FIT = 1.05;
const SIDE_GAP = 12;

/** Живой лист. Нажатие на любую его часть открывает соответствующий раздел. */
export function PreviewPane() {
  const t = editorText();
  const { resume, view, update, open } = useEditor();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [widthRef, paneWidth] = useElementWidth<HTMLDivElement>();
  /** null: лист сам подстраивается под ширину панели. */
  const [zoom, setZoom] = useState<number | null>(null);
  const activeSection = isTool(view) ? undefined : view;
  const hasExamples = useMemo(
    () => withExamples(resume, activeSection).examples.size > 0,
    [resume, activeSection],
  );
  const fitZoom = Math.min((paneWidth - 2 * SIDE_GAP) / SHEET_PX, MAX_FIT);
  const currentZoom = zoom ?? fitZoom;

  useEffect(() => {
    scrollRef.current
      ?.querySelector("[data-active]")
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeSection]);

  const hideExamples = () =>
    update((current) => ({ ...current, visited: getSectionIds(current) }), { undoable: false });

  return (
    <div className="flex h-full flex-col">
      <PreviewToolbar zoom={currentZoom} isFitted={zoom === null} onZoom={setZoom} />
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-auto">
        <div ref={widthRef}>
          {/* До первого замера ширины лист не показываем, чтобы он не прыгал. */}
          {paneWidth > 0 && (
            <div
              className="mx-auto pt-1 pb-6"
              style={{ width: SHEET_PX * currentZoom + 2 * SIDE_GAP, paddingInline: SIDE_GAP }}
            >
              {hasExamples && (
                <div className="mb-1.5 flex items-center justify-between gap-3 text-[13px] text-muted">
                  <p>{t.exampleNote}</p>
                  <Button variant="quiet" className="h-6! px-2! text-[13px]" onClick={hideExamples}>
                    {t.hideExample}
                  </Button>
                </div>
              )}
              <Sheet
                resume={resume}
                showExamples
                activeSection={activeSection}
                onSectionClick={(section) => open(section as SectionId)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
