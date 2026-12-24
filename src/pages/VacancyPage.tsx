import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useVacancies } from "@/entities/vacancy";
import { VacancyEditor, type VacancyTab } from "@/features/vacancies";
import { AppBar, LanguageSwitch } from "@/shared/ui";
import { BackLink } from "./BackLink";
import { pagesText } from "./messages";

const TABS: VacancyTab[] = ["vacancy", "match", "letter", "interview"];

/** Адрес: /vacancies/<id>/<вкладка>. */
export function VacancyPage() {
  const { id, tab } = useParams();
  const navigate = useNavigate();
  const vacancy = useVacancies().find((item) => item.id === id);
  if (!vacancy) return <Navigate to="/vacancies" replace />;

  return (
    <>
      <AppBar>
        <BackLink to="/vacancies" label={pagesText().vacancies} />
        <LanguageSwitch />
      </AppBar>
      <VacancyEditor
        key={vacancy.id}
        vacancy={vacancy}
        tab={TABS.find((item) => item === tab) ?? "vacancy"}
        onTabChange={(next) => navigate(`/vacancies/${vacancy.id}/${next}`, { replace: true })}
      />
    </>
  );
}
