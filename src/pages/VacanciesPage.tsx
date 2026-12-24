import { useVacancies } from "@/entities/vacancy";
import { VacancyList } from "@/features/vacancies";
import { MainBar } from "./MainBar";

export function VacanciesPage() {
  return (
    <>
      <MainBar />
      <main className="min-h-0 flex-1 overflow-y-auto">
        <VacancyList vacancies={useVacancies()} />
      </main>
    </>
  );
}
