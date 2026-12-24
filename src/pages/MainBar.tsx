import clsx from "clsx";
import { NavLink } from "react-router-dom";
import { AppBar, Brand, LanguageSwitch } from "@/shared/ui";
import { pagesText } from "./messages";

/** Верхняя полоса с двумя главными разделами приложения. */
export function MainBar() {
  const t = pagesText();
  const links = [
    { to: "/", label: t.resumes },
    { to: "/vacancies", label: t.vacancies },
  ];
  return (
    <AppBar>
      <Brand />
      <nav aria-label={t.mainSections} className="ml-2 flex gap-0.5 sm:ml-4">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              clsx(
                "flex h-8 items-center rounded-lg px-2.5 transition-colors pointer-coarse:h-11",
                isActive
                  ? "bg-marker font-medium text-ink"
                  : "text-frame-text hover:bg-frame-raised hover:text-white",
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <LanguageSwitch />
    </AppBar>
  );
}
