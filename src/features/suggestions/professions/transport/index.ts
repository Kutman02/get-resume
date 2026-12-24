import type { Industry } from "../../types";
import { courier } from "./courier";
import { driver } from "./driver";
import { logistics } from "./logistics";
import { warehouse } from "./warehouse";

export const transport: Industry = {
  id: "transport",
  label: { ru: "Транспорт и склад", ky: "Транспорт жана кампа" },
  professions: [driver, courier, warehouse, logistics],
};
