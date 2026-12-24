import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { EditorPage } from "@/pages/EditorPage";
import { HomePage } from "@/pages/HomePage";
import { NewResumePage } from "@/pages/NewResumePage";
import { ToastHost } from "@/shared/ui";
import { ErrorBoundary } from "./ErrorBoundary";

/** HashRouter не требует настройки сервера: приложение открывается с любого статического хостинга. */
export function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <div className="flex h-dvh flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/new" element={<NewResumePage />} />
            <Route path="/resume/:id/:view?" element={<EditorPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <ToastHost />
      </HashRouter>
    </ErrorBoundary>
  );
}
