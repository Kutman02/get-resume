/** Публичный вход: остальной код импортирует вакансии только отсюда. */
export {
  createVacancy,
  parseVacancy,
  VACANCY_STATUSES,
  type Vacancy,
  type VacancyStatus,
} from "./schema";
export { getStatusLabel, getVacancyTitle, useVacancies, vacancyStore } from "./store";
