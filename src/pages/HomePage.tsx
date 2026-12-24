import { useResumes } from "@/entities/resume";
import { Library } from "@/features/library";
import { StartScreen } from "@/features/start";
import { MainBar } from "./MainBar";

/** Главный экран: список резюме, а если их ещё нет, сразу создание первого. */
export function HomePage() {
  const resumes = useResumes();
  return (
    <>
      <MainBar />
      {resumes.length > 0 ? (
        <main className="min-h-0 flex-1 overflow-y-auto">
          <Library resumes={resumes} />
        </main>
      ) : (
        <StartScreen />
      )}
    </>
  );
}
