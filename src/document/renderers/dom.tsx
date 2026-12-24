import type { CSSProperties } from "react";
import type { BoxStyle, Renderer, TextStyle } from "../primitives";
import { useSheetState } from "./sheetState";

const UNITLESS = new Set(["flexGrow", "flexShrink", "fontWeight", "lineHeight"]);

/** Числа в шаблонах заданы в пунктах, как и в PDF. */
function toCss(style: BoxStyle | TextStyle = {}): CSSProperties {
  return Object.fromEntries(
    Object.entries(style).map(([key, value]) => [
      key,
      typeof value === "number" && !UNITLESS.has(key) ? `${value}pt` : value,
    ]),
  );
}

/** Рисует шаблон обычными элементами страницы. Используется в предпросмотре и миниатюрах. */
export const domRenderer: Renderer = {
  Box({ style, keepTogether, section, children }) {
    const { activeSection, examples } = useSheetState();
    return (
      <div
        className="sheet-box"
        style={toCss(style)}
        data-keep={keepTogether || undefined}
        data-section={section}
        data-active={(section !== undefined && section === activeSection) || undefined}
        data-example={(section !== undefined && examples.has(section)) || undefined}
      >
        {children}
      </div>
    );
  },

  Text({ style, field, children }) {
    const { examples } = useSheetState();
    return (
      <div
        className="sheet-text"
        style={toCss(style)}
        data-example={(field !== undefined && examples.has(field)) || undefined}
      >
        {children}
      </div>
    );
  },

  Photo({ src, size, radius }) {
    return (
      <img
        src={src}
        alt=""
        className="sheet-photo"
        style={{ width: `${size}pt`, height: `${size}pt`, borderRadius: `${radius}pt` }}
      />
    );
  },

  Backdrop({ color, left, width }) {
    return (
      <div
        className="sheet-backdrop"
        style={{ backgroundColor: color, left: `${left}pt`, width: `${width}pt` }}
      />
    );
  },
};
