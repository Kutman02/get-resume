import type { Industry } from "../../types";
import { backend } from "./backend";
import { data } from "./data";
import { devops } from "./devops";
import { frontend } from "./frontend";
import { mobile } from "./mobile";
import { oneC } from "./one-c";
import { qa } from "./qa";

export const it: Industry = {
  id: "it",
  label: { ru: "IT", ky: "IT" },
  professions: [frontend, backend, mobile, qa, devops, data, oneC],
};
