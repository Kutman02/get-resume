import type { ComponentType } from "react";
import type { TemplateId } from "@/entities/resume";
import type { DocumentModel } from "../model";
import { Banner, BANNER_MARGIN_Y } from "./Banner";
import { Margin } from "./Margin";
import { Sidebar } from "./Sidebar";
import { Strict } from "./Strict";

export interface Template {
  label: string;
  /** Верхнее и нижнее поле каждой страницы, pt. */
  marginY: number;
  Component: ComponentType<{ model: DocumentModel }>;
}

/** Новый шаблон: файл рядом, id в entities/resume/schema.ts и строка здесь. */
export const TEMPLATES: Record<TemplateId, Template> = {
  strict: { label: "Строгий", marginY: 42, Component: Strict },
  margin: { label: "С полями", marginY: 46, Component: Margin },
  sidebar: { label: "Две колонки", marginY: 36, Component: Sidebar },
  banner: { label: "С шапкой", marginY: BANNER_MARGIN_Y, Component: Banner },
};
