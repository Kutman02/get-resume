import type { Industry } from "../../types";
import { abroad } from "./abroad";
import { student } from "./student";

export const start: Industry = {
  id: "start",
  label: { ru: "Первая работа", ky: "Биринчи жумуш" },
  professions: [student, abroad],
};
