import type { ReactNode } from "react";
import { DocumentProvider, useDocumentContext } from "../DocumentContext";

/** Всё внутри рисуется цветом, читаемым поверх заливки. Нужен для цветных колонок. */
export function OnAccent({ children }: { children: ReactNode }) {
  const { renderer, theme } = useDocumentContext();
  const { onAccent } = theme;
  return (
    <DocumentProvider
      value={{ renderer, theme: { ...theme, ink: onAccent, muted: onAccent, accentText: onAccent } }}
    >
      {children}
    </DocumentProvider>
  );
}
