import type { Industry } from "../../types";
import { electrician } from "./electrician";
import { finishing } from "./finishing";
import { foreman } from "./foreman";
import { machinery } from "./machinery";
import { plumber } from "./plumber";
import { welder } from "./welder";

export const construction: Industry = {
  id: "construction",
  label: { ru: "Стройка", ky: "Курулуш" },
  professions: [finishing, welder, electrician, plumber, foreman, machinery],
};
