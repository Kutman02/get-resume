import type { Industry } from "../../types";
import { b2bSales } from "./b2b-sales";
import { callCenter } from "./call-center";
import { procurement } from "./procurement";
import { realEstate } from "./real-estate";
import { retail } from "./retail";

export const trade: Industry = {
  id: "trade",
  label: { ru: "Продажи", ky: "Соода" },
  professions: [retail, b2bSales, callCenter, realEstate, procurement],
};
