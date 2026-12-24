import type { Profession } from "../types";
import { digital } from "./digital";
import { office } from "./office";
import { service } from "./service";
import { social } from "./social";
import { trades } from "./trades";
import { universal } from "./universal";

/** Новая сфера добавляется в подходящий файл рядом, больше ничего менять не нужно. */
export const PROFESSIONS: Profession[] = [
  universal,
  ...service,
  ...trades,
  ...office,
  ...social,
  ...digital,
];

export { universal };
