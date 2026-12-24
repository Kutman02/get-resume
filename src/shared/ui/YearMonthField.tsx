import clsx from "clsx";
import { useState } from "react";
import { getMonthNames } from "@/shared/i18n";
import { controlClass, controlHeight, labelClass } from "./fieldStyles";
import { uiText } from "./messages";

const OLDEST_YEARS_AGO = 60;
/** Для ожидаемого года выпуска. */
const YEARS_AHEAD = 6;

interface YearMonthFieldProps {
  label: string;
  /** "2021-03", "2021" или пустая строка. */
  value: string;
  onChange: (value: string) => void;
  yearOnly?: boolean;
  disabled?: boolean;
}

/** Месяц и год двумя списками. Месяц необязателен: многие помнят только год. */
export function YearMonthField({ label, value, onChange, yearOnly, disabled }: YearMonthFieldProps) {
  const t = uiText();
  const [year = "", savedMonth = ""] = value.split("-");
  // Месяц могли выбрать раньше года, до выбора года помним его здесь.
  const [pendingMonth, setPendingMonth] = useState("");
  const month = year ? savedMonth : pendingMonth;
  const currentYear = new Date().getFullYear();
  const lastYear = currentYear + (yearOnly ? YEARS_AHEAD : 0);
  const years = Array.from({ length: lastYear - currentYear + OLDEST_YEARS_AGO }, (_, index) =>
    String(lastYear - index),
  );

  function change(nextYear: string, nextMonth: string) {
    setPendingMonth(nextMonth);
    onChange(nextYear && nextMonth && !yearOnly ? `${nextYear}-${nextMonth}` : nextYear);
  }

  const selectClass = clsx(controlClass, controlHeight, "pr-7 disabled:opacity-50");

  return (
    <fieldset disabled={disabled} className="min-w-0">
      <legend className={labelClass}>{label}</legend>
      <div className="flex gap-1.5">
        {!yearOnly && (
          <select
            aria-label={t.monthOf(label)}
            className={clsx(selectClass, "flex-[4]")}
            value={month}
            onChange={(event) => change(year, event.target.value)}
          >
            <option value="">{t.month}</option>
            {getMonthNames().map((name, index) => (
              <option key={name} value={String(index + 1).padStart(2, "0")}>
                {name}
              </option>
            ))}
          </select>
        )}
        <select
          aria-label={t.yearOf(label)}
          className={clsx(selectClass, "flex-[3]")}
          value={year}
          onChange={(event) => change(event.target.value, month)}
        >
          <option value="">{t.year}</option>
          {years.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}
