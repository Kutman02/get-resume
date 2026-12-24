import { useSyncExternalStore } from "react";
import { createCollection } from "@/shared/lib/collection";
import { vacancyText } from "./messages";
import { parseVacancy, type Vacancy, type VacancyStatus } from "./schema";

export const vacancyStore = createCollection<Vacancy>({
  prefix: "get-resume:vacancy:",
  parse: parseVacancy,
});

export const useVacancies = (): Vacancy[] =>
  useSyncExternalStore(vacancyStore.subscribe, vacancyStore.getAll);

export const getStatusLabel = (status: VacancyStatus): string => vacancyText().statuses[status];

export const getVacancyTitle = (vacancy: Vacancy): string =>
  vacancy.position.trim() || vacancy.company.trim() || vacancyText().untitled;
