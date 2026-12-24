import clsx from "clsx";
import { APP_LANGUAGES, getLanguage, setLanguage, type AppLanguage } from "@/shared/i18n";
import { uiText } from "./messages";

/** Каждый язык назван на нём самом: так его найдёт и тот, кто не понимает текущий. */
const NAMES: Record<AppLanguage, { full: string; short: string }> = {
  ky: { full: "Кыргызча", short: "Кыр" },
  ru: { full: "Русский", short: "Рус" },
};

/** Язык приложения. Стоит в верхней полосе справа. */
export function LanguageSwitch() {
  const current = getLanguage();
  return (
    <div role="group" aria-label={uiText().appLanguage} className="ml-auto flex shrink-0 gap-0.5">
      {APP_LANGUAGES.map((language) => (
        <button
          key={language}
          type="button"
          lang={language}
          aria-label={NAMES[language].full}
          aria-pressed={language === current}
          className={clsx(
            "h-8 rounded-lg px-2 text-[13px] transition-colors pointer-coarse:h-11 pointer-coarse:px-2.5",
            language === current
              ? "bg-frame-raised font-medium text-white"
              : "text-frame-text hover:text-white",
          )}
          onClick={() => setLanguage(language)}
        >
          <span className="max-sm:hidden">{NAMES[language].full}</span>
          <span className="sm:hidden">{NAMES[language].short}</span>
        </button>
      ))}
    </div>
  );
}
