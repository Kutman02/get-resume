import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { StartScreen } from "@/features/start";
import { AppBar } from "@/shared/ui";

export function NewResumePage() {
  return (
    <>
      <AppBar>
        <Link
          to="/"
          className="-ml-1 inline-flex h-9 items-center gap-2 rounded-lg px-2 font-medium hover:bg-frame-raised pointer-coarse:h-11"
        >
          <ArrowLeft size={20} aria-hidden />
          Мои резюме
        </Link>
      </AppBar>
      <StartScreen />
    </>
  );
}
