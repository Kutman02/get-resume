import clsx from "clsx";
import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { resumeStore, type Resume } from "@/entities/resume";
import { usePageCount } from "@/features/preview";
import { reviewResume } from "@/features/review";
import { EditorBar } from "./components/EditorBar";
import { MobileTabs, type MobileTab } from "./components/MobileTabs";
import { PreviewPane } from "./components/PreviewPane";
import { SectionNav } from "./components/SectionNav";
import { SectionPanel } from "./components/SectionPanel";
import {
  EditorProvider,
  isTool,
  type EditorContextValue,
  type EditorView,
} from "./EditorContext";
import { editorText } from "./messages";
import { useHotkeys } from "./useHotkeys";

/**
 * Экран редактора: разделы, форма и живой лист.
 * На телефоне форма и лист не помещаются рядом, поэтому переключаются нижней панелью.
 */
export function Editor({ resume, view }: { resume: Resume; view: EditorView }) {
  const navigate = useNavigate();
  const [isPreviewShown, setIsPreviewShown] = useState(false);
  const pages = usePageCount(resume);
  useHotkeys(resume.id);

  const update = useCallback<EditorContextValue["update"]>(
    (change, options) => resumeStore.update(resume.id, change, options),
    [resume.id],
  );

  const context = useMemo<EditorContextValue>(
    () => ({
      resume,
      view,
      pages,
      update,
      review: reviewResume(resume, pages),
      open(next) {
        setIsPreviewShown(false);
        if (!isTool(view) && !resume.visited.includes(view)) {
          update((current) => ({ ...current, visited: [...current.visited, view] }), {
            undoable: false,
          });
        }
        // replace: кнопка «Назад» возвращает к списку резюме, а не листает разделы.
        navigate(`/resume/${resume.id}/${next}`, { replace: true });
      },
    }),
    [resume, view, pages, update, navigate],
  );

  function changeTab(tab: MobileTab) {
    if (tab === "preview") return setIsPreviewShown(true);
    if (tab !== "fill") return context.open(tab);
    if (isTool(view)) context.open("contacts");
    else setIsPreviewShown(false);
  }

  const activeTab: MobileTab = isPreviewShown ? "preview" : isTool(view) ? view : "fill";

  return (
    <EditorProvider value={context}>
      <EditorBar />
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className={clsx("contents", activeTab !== "fill" && "max-lg:hidden")}>
          <SectionNav />
        </div>
        <main
          className={clsx(
            "min-h-0 lg:w-[25rem] lg:shrink-0 xl:w-[29rem]",
            isPreviewShown ? "max-lg:hidden" : "max-lg:flex-1",
          )}
        >
          <SectionPanel />
        </main>
        <aside
          aria-label={editorText().preview}
          className={clsx("min-h-0 min-w-0 flex-1", !isPreviewShown && "max-lg:hidden")}
        >
          <PreviewPane />
        </aside>
      </div>
      <MobileTabs active={activeTab} onChange={changeTab} />
    </EditorProvider>
  );
}
