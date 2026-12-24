import { useId } from "react";
import { ComboboxInput, type ComboboxInputProps } from "./ComboboxInput";
import { FieldFrame, type FieldProps } from "./FieldFrame";
import { controlHeight, noteId } from "./fieldStyles";

/** ComboboxInput с подписью: замена TextField там, где есть что подсказать. */
export function Combobox({
  label,
  hint,
  warning,
  className,
  ...props
}: FieldProps & Omit<ComboboxInputProps, "id">) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, hint, warning, className }}>
      <ComboboxInput
        id={id}
        aria-describedby={hint || warning ? noteId(id) : undefined}
        className={controlHeight}
        autoComplete="off"
        {...props}
      />
    </FieldFrame>
  );
}
