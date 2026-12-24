import type { Industry } from "../../types";
import { civilService } from "./civil-service";
import { ngo } from "./ngo";
import { security } from "./security";

export const society: Industry = {
  id: "society",
  label: { ru: "Госслужба и охрана", ky: "Мамлекеттик кызмат жана кароол" },
  professions: [civilService, ngo, security],
};
