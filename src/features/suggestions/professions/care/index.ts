import type { Industry } from "../../types";
import { beauty } from "./beauty";
import { caregiver } from "./caregiver";
import { cleaning } from "./cleaning";
import { hair } from "./hair";

export const care: Industry = {
  id: "care",
  label: { ru: "Красота и дом", ky: "Сулуулук жана үй" },
  professions: [hair, beauty, cleaning, caregiver],
};
