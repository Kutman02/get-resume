import { StartScreen } from "@/features/start";
import { AppBar, LanguageSwitch } from "@/shared/ui";
import { BackLink } from "./BackLink";
import { pagesText } from "./messages";

export function NewResumePage() {
  return (
    <>
      <AppBar>
        <BackLink to="/" label={pagesText().myResumes} />
        <LanguageSwitch />
      </AppBar>
      <StartScreen />
    </>
  );
}
