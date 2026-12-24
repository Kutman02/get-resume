import { useResumes } from "@/entities/resume";
import { Library } from "@/features/library";
import { StartScreen } from "@/features/start";
import { AppBar, Brand } from "@/shared/ui";

/** Главный экран: список резюме, а если их ещё нет, сразу создание первого. */
export function HomePage() {
  const resumes = useResumes();
  return (
    <>
      <AppBar>
        <Brand />
      </AppBar>
      {resumes.length > 0 ? <Library resumes={resumes} /> : <StartScreen />}
    </>
  );
}
