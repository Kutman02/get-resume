import clsx from "clsx";
import { useState } from "react";
import { INDUSTRIES, translatePhrase } from "@/features/suggestions";
import { getLanguage, type AppLanguage } from "@/shared/i18n";
import { startText } from "./messages";

const POPULAR_ID = "popular";

const POPULAR_POSITIONS = [
  "Продавец-консультант",
  "Менеджер по продажам",
  "Повар",
  "Официант",
  "Водитель",
  "Бухгалтер",
  "Администратор",
  "Медсестра",
  "Учитель",
  "Швея",
  "Сварщик",
  "Электрик",
  "Кладовщик",
  "SMM-менеджер",
  "Frontend-разработчик",
  "Графический дизайнер",
];

/** Названия сфер на языке приложения, должности на языке будущего резюме. */
const getGroups = (language: AppLanguage) => [
  {
    id: POPULAR_ID,
    label: startText().popular,
    positions: POPULAR_POSITIONS.map((position) => translatePhrase(position, language)),
  },
  ...INDUSTRIES.map(({ id, label, professions }) => ({
    id,
    label: label[getLanguage()],
    positions: professions.flatMap((profession) => profession[language].positions),
  })),
];

interface PositionBrowserProps {
  language: AppLanguage;
  value: string;
  onPick: (position: string) => void;
}

/** Должности по сферам: для тех, кто хочет выбрать, а не печатать. */
export function PositionBrowser({ language, value, onPick }: PositionBrowserProps) {
  const [groupId, setGroupId] = useState(POPULAR_ID);
  const groups = getGroups(language);
  const positions = groups.find((item) => item.id === groupId)?.positions ?? [];
  return (
    <div className="mt-4">
      <div
        role="group"
        aria-label={startText().field}
        className="flex flex-wrap gap-x-3 gap-y-0.5 text-[13px]"
      >
        {groups.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === groupId}
            className={clsx(
              "border-b-2 py-0.5 transition-colors pointer-coarse:py-2",
              id === groupId
                ? "border-primary font-medium text-ink"
                : "border-transparent text-muted hover:text-ink",
            )}
            onClick={() => setGroupId(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <ul className="mt-2.5 flex max-h-52 flex-wrap content-start gap-1.5 overflow-y-auto">
        {positions.map((position) => (
          <li key={position}>
            <button
              type="button"
              aria-pressed={position === value}
              className="rounded-md bg-field px-2 py-0.5 text-[13px] transition-colors hover:bg-line aria-pressed:bg-marker pointer-coarse:py-2"
              onClick={() => onPick(position)}
            >
              {position}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
