import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { DocumentProvider } from "../DocumentContext";
import type { DocumentModel } from "../model";
import type { Template } from "../templates";
import { PAGE } from "../theme";
import { domRenderer } from "./dom";

/**
 * Переносы строк для PDF берём у браузера. Модуль PDF переносит слова по-своему,
 * и без этого конец страницы в файле не совпадал бы с предпросмотром.
 */
export type LineBreaks = (text: string) => string;

/** Рисует лист за пределами экрана и запоминает, где браузер перенёс каждую строку. */
export async function measureLineBreaks(
  model: DocumentModel,
  { Component }: Template,
): Promise<LineBreaks> {
  const { fontFamily } = model.theme;
  await Promise.all(
    [400, 700].map((weight) => document.fonts.load(`${weight} 10pt "${fontFamily}"`)),
  );

  const host = document.createElement("div");
  host.className = "sheet";
  host.style.cssText = `position:absolute;left:-9999px;top:0;width:${PAGE.width}pt;font-family:"${fontFamily}"`;
  document.body.append(host);
  const root = createRoot(host);
  // Один и тот же текст может встретиться в колонках разной ширины, поэтому храним все варианты.
  const variants = new Map<string, string[]>();
  try {
    flushSync(() =>
      root.render(
        <DocumentProvider value={{ renderer: domRenderer, theme: model.theme }}>
          <Component model={model} />
        </DocumentProvider>,
      ),
    );
    for (const element of host.querySelectorAll(".sheet-text")) {
      const text = element.textContent;
      variants.set(text, [...(variants.get(text) ?? []), readLines(element)]);
    }
  } finally {
    root.unmount();
    host.remove();
  }

  // Шаблон обходит тексты в том же порядке, поэтому варианты выдаём по очереди.
  return (text) => {
    const queue = variants.get(text);
    if (!queue) return text;
    return (queue.length > 1 ? queue.shift() : queue[0]) ?? text;
  };
}

/** Возвращает текст элемента, где на месте каждого переноса стоит "\n". */
function readLines(element: Element): string {
  const node = element.firstChild;
  if (!(node instanceof Text)) return element.textContent;
  const text = node.data;
  const range = document.createRange();
  const lines: string[] = [];
  let lineStart = 0;
  let lineTop: number | undefined;

  for (let index = 0; index < text.length; index += 1) {
    if (/\s/.test(text.charAt(index))) continue;
    range.setStart(node, index);
    range.setEnd(node, index + 1);
    const { top } = range.getBoundingClientRect();
    if (lineTop !== undefined && top > lineTop + 1) {
      lines.push(text.slice(lineStart, index).trimEnd());
      lineStart = index;
    }
    lineTop = top;
  }
  return [...lines, text.slice(lineStart)].join("\n");
}
