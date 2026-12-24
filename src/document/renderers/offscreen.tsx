import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { DocumentProvider } from "../DocumentContext";
import type { DocumentModel } from "../model";
import type { Template } from "../templates";
import { PAGE } from "../theme";
import { domRenderer } from "./dom";

/**
 * Рисует лист за пределами экрана, даёт его измерить и убирает.
 * Так узнаём переносы строк для PDF и число страниц, даже если предпросмотр сейчас скрыт.
 */
export async function measureOffscreen<T>(
  model: DocumentModel,
  { Component, marginY }: Template,
  measure: (sheet: HTMLElement) => T,
): Promise<T> {
  const { fontFamily } = model.theme;
  await Promise.all(
    [400, 700].map((weight) => document.fonts.load(`${weight} 10pt "${fontFamily}"`)),
  );

  const host = document.createElement("div");
  host.className = "sheet";
  host.inert = true;
  host.style.cssText = `position:absolute;left:-9999px;top:0;width:${PAGE.width}pt;padding-top:${marginY}pt;font-family:"${fontFamily}"`;
  document.body.append(host);
  const root = createRoot(host);
  try {
    flushSync(() =>
      root.render(
        <DocumentProvider value={{ renderer: domRenderer, theme: model.theme }}>
          <Component model={model} />
        </DocumentProvider>,
      ),
    );
    return measure(host);
  } finally {
    root.unmount();
    host.remove();
  }
}
