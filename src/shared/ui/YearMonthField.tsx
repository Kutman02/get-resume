import clsx from "clsx";
import { useState } from "react";
import { controlClass } from "./fields";

const MONTHS = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь",
];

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

  const selectClass = clsx(controlClass, "h-10 pr-7 pl-2.5 disabled:opacity-50 pointer-coarse:h-11");

  return (
    <fieldset disabled={disabled} className="min-w-0">
      <legend className="mb-1 font-medium">{label}</legend>
      <div className="flex gap-1.5">
        {!yearOnly && (
          <select
            aria-label={`${label}, месяц`}
            className={clsx(selectClass, "flex-[4]")}
            value={month}
            onChange={(event) => change(year, event.target.value)}
          >
            <option value="">Месяц</option>
            {MONTHS.map((name, index) => (
              <option key={name} value={String(index + 1).padStart(2, "0")}>
                {name}
              </option>
            ))}
          </select>
        )}
        <select
          aria-label={`${label}, год`}
          className={clsx(selectClass, "flex-[3]")}
          value={year}
          onChange={(event) => change(event.target.value, month)}
        >
          <option value="">Год</option>
          {years.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}
