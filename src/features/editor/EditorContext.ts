import { createContext, use } from "react";
import type { Resume, SectionId } from "@/entities/resume";
import type { Review } from "@/features/review";
import type { UpdateOptions } from "@/shared/lib/collection";

/** Что сейчас открыто в редакторе: раздел резюме, «Оформление» или «Проверка». */
export type EditorTool = "design" | "check";
export type EditorView = SectionId | EditorTool;

export const isTool = (view: EditorView): view is EditorTool =>
  view === "design" || view === "check";

export interface EditorContextValue {
  resume: Resume;
  view: EditorView;
  review: Review;
  /** Сколько страниц будет в файле. null, пока не посчитано. */
  pages: number | null;
  /** Любое изменение резюме. Сохраняется само. */
  update: (change: (current: Resume) => Resume, options?: UpdateOptions) => void;
  /** Перейти к разделу. */
  open: (view: EditorView) => void;
}

const EditorContext = createContext<EditorContextValue | null>(null);
export const EditorProvider = EditorContext.Provider;

export function useEditor(): EditorContextValue {
  const context = use(EditorContext);
  if (!context) throw new Error("useEditor нужно вызывать внутри EditorProvider");
  return context;
}
