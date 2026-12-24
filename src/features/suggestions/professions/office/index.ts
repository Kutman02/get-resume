import type { Industry } from "../../types";
import { accounting } from "./accounting";
import { admin } from "./admin";
import { finance } from "./finance";
import { hr } from "./hr";
import { law } from "./law";
import { translator } from "./translator";

export const office: Industry = {
  id: "office",
  label: { ru: "Офис и финансы", ky: "Кеңсе жана финансы" },
  professions: [admin, hr, translator, accounting, finance, law],
};
