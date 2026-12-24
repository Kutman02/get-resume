import type { Industry } from "../../types";
import { events } from "./events";
import { leadership } from "./leadership";
import { marketing } from "./marketing";
import { project } from "./project";
import { smm } from "./smm";

export const management: Industry = {
  id: "management",
  label: { ru: "Управление и маркетинг", ky: "Башкаруу жана маркетинг" },
  professions: [leadership, project, marketing, smm, events],
};
