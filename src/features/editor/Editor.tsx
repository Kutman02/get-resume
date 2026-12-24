import clsx from "clsx";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { resumeStore, type Resume } from "@/entities/resume";
import { useResumeDownload } from "@/features/export";
import { EditorBar } from "./components/EditorBar";
import { MobileTabs, type MobileTab } from "./components/MobileTabs";
import { PreviewPane } from "./components/PreviewPane";
import { SectionNav } from "./components/SectionNav";
import { SectionPanel } from "./components/SectionPanel";
import { EditorProvider, type EditorContextValue, type EditorView } from "./EditorContext";

/**
 * Экран редактора: разделы, форма и живой лист.
 * На телефоне форма и лист не помещаются рядом, поэтому переключаются нижней панелью.
 */
export function Editor({ resume, view }: { resume: Resume; view: EditorView }) {
  const navigate = useNavigate();
  const [isPreviewShown, setIsPreviewShown] = useState(false);

  const context = useMemo<EditorContextValue>(() => {
    const update: EditorContextValue["update"] = (change) => resumeStore.update(resume.id, change);
    return {
      resume,
      view,
      update,
      open(next) {
        if (view !== "design" && !resume.visited.includes(view)) {
          update((current) => ({ ...current, visited: [...current.visited, view] }));
        }
        // replace: кнопка «Назад» возвращает к списку резюме, а не листает разделы.
        navigate(`/resume/${resume.id}/${next}`, { replace: true });
      },
    };
  }, [resume, view, navigate]);

  const { download, isDownloading, dialog } = useResumeDownload(() => {
    setIsPreviewShown(false);
    context.open("contacts");
  });
  const downloadProps = { onDownload: () => download(resume), isDownloading };

  function changeTab(tab: MobileTab) {
    setIsPreviewShown(tab === "preview");
    if (tab === "design") context.open("design");
    if (tab === "fill" && view === "design") context.open("contacts");
  }

  const activeTab: MobileTab = isPreviewShown ? "preview" : view === "design" ? "design" : "fill";

  return (
    <EditorProvider value={context}>
      <EditorBar {...downloadProps} />
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className={clsx("contents", activeTab !== "fill" && "max-lg:hidden")}>
          <SectionNav />
        </div>
        <main
          className={clsx(
            "min-h-0 lg:w-[27rem] lg:shrink-0 xl:w-[31rem]",
            isPreviewShown ? "max-lg:hidden" : "max-lg:flex-1",
          )}
        >
          <SectionPanel {...downloadProps} />
        </main>
        <aside
          aria-label="Как выглядит резюме"
          className={clsx("min-h-0 min-w-0 flex-1", !isPreviewShown && "max-lg:hidden")}
        >
          <PreviewPane onSectionOpened={() => setIsPreviewShown(false)} />
        </aside>
      </div>
      <MobileTabs active={activeTab} onChange={changeTab} />
      {dialog}
    </EditorProvider>
  );
}
