import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/shared/ui";
import { appText } from "./messages";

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
    const t = appText();
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-xl font-semibold">{t.crashed}</h1>
        <p className="text-muted">{t.crashedHint}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          {t.reload}
        </Button>
      </div>
    );
  }
}
