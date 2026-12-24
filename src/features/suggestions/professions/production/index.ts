import type { Industry } from "../../types";
import { agriculture } from "./agriculture";
import { autoMechanic } from "./auto-mechanic";
import { engineer } from "./engineer";
import { machineOperator } from "./machine-operator";
import { mining } from "./mining";
import { sewing } from "./sewing";

export const production: Industry = {
  id: "production",
  label: { ru: "Производство", ky: "Өндүрүш" },
  professions: [sewing, autoMechanic, machineOperator, engineer, mining, agriculture],
};
