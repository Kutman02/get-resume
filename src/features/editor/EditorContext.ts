import { createContext, use } from "react";
import type { Resume, SectionId } from "@/entities/resume";

/** Что сейчас открыто в редакторе: раздел резюме или «Оформление». */
export type EditorView = SectionId | "design";

export interface EditorContextValue {
  resume: Resume;
  view: EditorView;
  /** Любое изменение резюме. Сохраняется само. */
  update: (change: (current: Resume) => Resume) => void;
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
