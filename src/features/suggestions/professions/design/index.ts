import type { Industry } from "../../types";
import { graphicDesign } from "./graphic-design";
import { interior } from "./interior";
import { photoVideo } from "./photo-video";
import { uiDesign } from "./ui-design";

export const design: Industry = {
  id: "design",
  label: { ru: "Дизайн и медиа", ky: "Дизайн жана медиа" },
  professions: [uiDesign, graphicDesign, interior, photoVideo],
};
