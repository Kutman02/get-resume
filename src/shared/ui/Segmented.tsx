import clsx from "clsx";
import { useId } from "react";
import { labelClass } from "./fieldStyles";

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** Выбор одного из нескольких коротких вариантов. */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedProps<T>) {
  const name = useId();
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="flex rounded-lg bg-field p-0.5">
        {options.map((option) => (
          <label
            key={option.value}
            className={clsx(
              "flex h-7 flex-1 cursor-pointer items-center justify-center rounded-md px-2 text-center transition-colors has-focus-visible:outline-2 has-focus-visible:outline-primary pointer-coarse:h-10",
              option.value === value ? "bg-primary text-white" : "hover:text-primary",
            )}
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
