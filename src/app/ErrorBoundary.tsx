import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/shared/ui";

/** Если что-то сломалось, человек видит понятное сообщение вместо белого экрана. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-xl font-semibold">Приложение остановилось из-за ошибки</h1>
        <p className="text-muted">Резюме сохранены в браузере. Обновите страницу, чтобы продолжить.</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          Обновить страницу
        </Button>
      </div>
    );
  }
}
