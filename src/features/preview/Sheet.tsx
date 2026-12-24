import { useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import {
  buildDocument,
  DocumentProvider,
  domRenderer,
  SheetStateProvider,
  TEMPLATES,
} from "@/document";
import type { Resume } from "@/entities/resume";
import { useElementWidth } from "@/shared/lib/useElementWidth";
import { withExamples } from "./examples";
import { PAGE_GAP, paginate, SHEET_HEIGHT, SHEET_WIDTH } from "./paginate";

interface SheetProps {
  resume: Resume;
  /** Показывать серый пример на пустых местах. */
  showExamples?: boolean;
  /** Показать только первую страницу: для миниатюр. */
  firstPageOnly?: boolean;
  activeSection?: string;
  onSectionClick?: (section: string) => void;
}

const NO_EXAMPLES: ReadonlySet<string> = new Set();

/** Лист резюме, вписанный в ширину контейнера. */
export function Sheet({
  resume,
  showExamples = false,
  firstPageOnly = false,
  activeSection,
  onSectionClick,
}: SheetProps) {
  const [containerRef, containerWidth] = useElementWidth<HTMLDivElement>();
  const sheetRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);

  const { model, examples } = useMemo(() => {
    if (!showExamples) return { model: buildDocument(resume), examples: NO_EXAMPLES };
    const filled = withExamples(resume, activeSection);
    return { model: buildDocument(filled.resume), examples: filled.examples };
  }, [resume, showExamples, activeSection]);

  const { Component, marginY } = TEMPLATES[resume.design.template];

  // Пока лист скрыт или не измерен, высоту блоков узнать нельзя.
  const isMeasured = containerWidth > 0;

  useLayoutEffect(() => {
    if (!isMeasured) return;
    const update = () => {
      if (sheetRef.current) setPageCount(paginate(sheetRef.current, marginY));
    };
    update();
    // Шрифт листа мог догрузиться позже и изменить высоту строк.
    document.fonts.addEventListener("loadingdone", update);
    return () => document.fonts.removeEventListener("loadingdone", update);
  }, [model, marginY, isMeasured]);

  const pages = firstPageOnly ? 1 : pageCount;
  const scale = containerWidth / SHEET_WIDTH;
  const height = pages * SHEET_HEIGHT + (pages - 1) * PAGE_GAP;

  function handleClick(event: MouseEvent) {
    const section = (event.target as Element).closest<HTMLElement>("[data-section]");
    if (section?.dataset.section) onSectionClick?.(section.dataset.section);
  }

  return (
    <div ref={containerRef} style={{ height: height * scale }}>
      <div
        ref={sheetRef}
        className="sheet"
        data-interactive={onSectionClick !== undefined || undefined}
        style={{
          width: SHEET_WIDTH,
          height,
          paddingTop: `${marginY}pt`,
          fontFamily: `"${model.theme.fontFamily}", sans-serif`,
          transform: `scale(${scale})`,
        }}
        onClick={onSectionClick ? handleClick : undefined}
      >
        <DocumentProvider value={{ renderer: domRenderer, theme: model.theme }}>
          <SheetStateProvider value={{ activeSection, examples }}>
            <Component model={model} />
          </SheetStateProvider>
        </DocumentProvider>
        {Array.from({ length: pages - 1 }, (_, index) => (
          <div
            key={index}
            className="sheet-gap"
            style={{ top: (index + 1) * SHEET_HEIGHT + index * PAGE_GAP, height: PAGE_GAP }}
          />
        ))}
      </div>
    </div>
  );
}
