import type { Industry } from "../../types";
import { dentist } from "./dentist";
import { doctor } from "./doctor";
import { nurse } from "./nurse";
import { pharmacy } from "./pharmacy";
import { psychology } from "./psychology";

export const medicine: Industry = {
  id: "medicine",
  label: { ru: "Медицина", ky: "Медицина" },
  professions: [nurse, doctor, dentist, pharmacy, psychology],
};
