import { createContext, use } from "react";
import type { Renderer } from "./primitives";
import type { DocumentTheme } from "./theme";

/** Передаёт шаблону оформление и способ отрисовки: на экран или в PDF. */
interface DocumentContextValue {
  renderer: Renderer;
  theme: DocumentTheme;
}

const DocumentContext = createContext<DocumentContextValue | null>(null);
export const DocumentProvider = DocumentContext.Provider;

export function useDocumentContext(): DocumentContextValue {
  const context = use(DocumentContext);
  if (!context) throw new Error("Шаблон резюме должен быть внутри DocumentProvider");
  return context;
}

export const useTheme = (): DocumentTheme => useDocumentContext().theme;
