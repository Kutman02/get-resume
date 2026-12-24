import type { Industry } from "../../types";
import { baker } from "./baker";
import { cook } from "./cook";
import { hotel } from "./hotel";
import { tourism } from "./tourism";
import { waiter } from "./waiter";

export const food: Industry = {
  id: "food",
  label: { ru: "Кафе и гостиницы", ky: "Кафе жана мейманкана" },
  professions: [cook, baker, waiter, hotel, tourism],
};
