import type { Industry, Profession } from "../types";
import { care } from "./care";
import { construction } from "./construction";
import { design } from "./design";
import { education } from "./education";
import { food } from "./food";
import { it } from "./it";
import { management } from "./management";
import { medicine } from "./medicine";
import { office } from "./office";
import { production } from "./production";
import { society } from "./society";
import { start } from "./start";
import { trade } from "./trade";
import { transport } from "./transport";
import { universal } from "./universal";

/** Порядок здесь это порядок на экране. Новую профессию добавляйте в файл её отрасли. */
export const INDUSTRIES: Industry[] = [
  trade,
  food,
  care,
  transport,
  construction,
  production,
  office,
  management,
  medicine,
  education,
  it,
  design,
  society,
  start,
];

export const PROFESSIONS: Profession[] = [
  universal,
  ...INDUSTRIES.flatMap((industry) => industry.professions),
];

export { universal };
