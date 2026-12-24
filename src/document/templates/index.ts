import type { ComponentType } from "react";
import type { TemplateId } from "@/entities/resume";
import type { DocumentModel } from "../model";
import { Banner, BANNER_MARGIN_Y } from "./Banner";
import { Classic } from "./Classic";
import { Dense } from "./Dense";
import { Margin } from "./Margin";
import { Rail } from "./Rail";
import { Sidebar } from "./Sidebar";
import { Strict } from "./Strict";
import { Timeline } from "./Timeline";

export interface Template {
  /** Верхнее и нижнее поле каждой страницы, pt. */
  marginY: number;
  Component: ComponentType<{ model: DocumentModel }>;
}

/** Новый шаблон: файл рядом, id в entities/resume/schema.ts, название в ../messages.ts и строка здесь. */
export const TEMPLATES: Record<TemplateId, Template> = {
  strict: { marginY: 42, Component: Strict },
  classic: { marginY: 44, Component: Classic },
  dense: { marginY: 28, Component: Dense },
  margin: { marginY: 46, Component: Margin },
  timeline: { marginY: 42, Component: Timeline },
  sidebar: { marginY: 36, Component: Sidebar },
  rail: { marginY: 38, Component: Rail },
  banner: { marginY: BANNER_MARGIN_Y, Component: Banner },
};
