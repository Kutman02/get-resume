import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { EditorPage } from "@/pages/EditorPage";
import { HomePage } from "@/pages/HomePage";
import { NewResumePage } from "@/pages/NewResumePage";
import { VacanciesPage } from "@/pages/VacanciesPage";
import { VacancyPage } from "@/pages/VacancyPage";
import { useLanguage } from "@/shared/i18n";
import { ToastHost } from "@/shared/ui";
import { ErrorBoundary } from "./ErrorBoundary";

/** HashRouter не требует настройки сервера: приложение открывается с любого статического хостинга. */
export function App() {
  // Без этой подписки смена языка не перерисует экран.
  useLanguage();
  return (
    <ErrorBoundary>
      <HashRouter>
        <div className="flex h-dvh flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/new" element={<NewResumePage />} />
            <Route path="/resume/:id/:view?" element={<EditorPage />} />
            <Route path="/vacancies" element={<VacanciesPage />} />
            <Route path="/vacancies/:id/:tab?" element={<VacancyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <ToastHost />
      </HashRouter>
    </ErrorBoundary>
  );
}
