import type { Industry } from "../../types";
import { kindergarten } from "./kindergarten";
import { sport } from "./sport";
import { teacher } from "./teacher";
import { tutor } from "./tutor";

export const education: Industry = {
  id: "education",
  label: { ru: "Образование и спорт", ky: "Билим берүү жана спорт" },
  professions: [teacher, kindergarten, tutor, sport],
};
