import type { ComponentType, ReactNode } from "react";
import { useDocumentContext } from "./DocumentContext";

/**
 * «Кирпичики», из которых собраны шаблоны. Один и тот же шаблон рисуется дважды:
 *   renderers/dom.tsx — на экране, мгновенно;
 *   renderers/pdf.tsx — в PDF с настоящим текстом, который можно выделить и найти.
 *
 * Поэтому в стилях разрешено только то, что одинаково понимают браузер и @react-pdf/renderer.
 */
type Edge = "Top" | "Right" | "Bottom" | "Left";

export interface BoxStyle
  extends Partial<Record<`padding${Edge}` | `margin${Exclude<Edge, "Top">}`, number>> {
  flexDirection?: "row" | "column";
  flexWrap?: "wrap";
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: number;
  alignItems?: "flex-start" | "center" | "flex-end" | "stretch";
  justifyContent?: "flex-start" | "center" | "space-between";
  rowGap?: number;
  columnGap?: number;
  width?: number;
  height?: number;
  /** Отступ сверху у Box с keepTogether занят разбивкой на страницы, см. renderers/paginate.ts. */
  marginTop?: number;
  backgroundColor?: string;
  borderRadius?: number;
  borderBottomWidth?: number;
  borderBottomColor?: string;
  borderLeftWidth?: number;
  borderLeftColor?: string;
}

export interface TextStyle {
  fontSize?: number;
  fontWeight?: 400 | 700;
  lineHeight?: number;
  letterSpacing?: number;
  color?: string;
  textAlign?: "left" | "center" | "right";
}

export interface BoxProps {
  style?: BoxStyle;
  /** Не разрывать между страницами. */
  keepTogether?: boolean;
  /** Часть листа, по нажатию на которую открывается этот раздел. */
  section?: string;
  children?: ReactNode;
}

export interface TextProps {
  style?: TextStyle;
  /** Имя поля: по нему предпросмотр понимает, что здесь серый пример. */
  field?: string;
  href?: string;
  children: string;
}

export interface PhotoProps {
  src: string;
  size: number;
  radius: number;
}

/** Фон на всю высоту каждой страницы, например боковая колонка. */
export interface BackdropProps {
  color: string;
  left: number;
  width: number;
}

export interface Renderer {
  Box: ComponentType<BoxProps>;
  Text: ComponentType<TextProps>;
  Photo: ComponentType<PhotoProps>;
  Backdrop: ComponentType<BackdropProps>;
}

export function Box(props: BoxProps) {
  const { renderer } = useDocumentContext();
  return <renderer.Box {...props} />;
}

export function Text({ style, ...props }: TextProps) {
  const { renderer, theme } = useDocumentContext();
  // Размер и межстрочный интервал задаём каждому тексту явно:
  // в PDF интервал наследуется не так, как в браузере.
  const base: TextStyle = {
    fontSize: theme.size(1),
    lineHeight: theme.lineHeight,
    fontWeight: 400,
    color: theme.ink,
  };
  return <renderer.Text {...props} style={{ ...base, ...style }} />;
}

export function Photo(props: PhotoProps) {
  const { renderer } = useDocumentContext();
  return <renderer.Photo {...props} />;
}

export function Backdrop(props: BackdropProps) {
  const { renderer } = useDocumentContext();
  return <renderer.Backdrop {...props} />;
}
