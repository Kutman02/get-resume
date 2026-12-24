import clsx from "clsx";
import {
  useId,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { FieldFrame, type FieldProps } from "./FieldFrame";
import { controlClass, controlHeight, noteId } from "./fieldStyles";

/** Поле сообщает новое значение, а не событие браузера. */
type ValueProps<Attributes> = FieldProps &
  Omit<Attributes, "onChange" | "value"> & {
    value: string;
    onChange: (value: string) => void;
  };

export function TextField({
  label,
  hint,
  warning,
  className,
  onChange,
  ...props
}: ValueProps<InputHTMLAttributes<HTMLInputElement>>) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, hint, warning, className }}>
      <input
        id={id}
        type="text"
        aria-describedby={hint || warning ? noteId(id) : undefined}
        className={clsx(controlClass, controlHeight)}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
    </FieldFrame>
  );
}

export function TextArea({
  label,
  hint,
  warning,
  className,
  onChange,
  ...props
}: ValueProps<TextareaHTMLAttributes<HTMLTextAreaElement>>) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, hint, warning, className }}>
      <textarea
        id={id}
        rows={4}
        aria-describedby={hint || warning ? noteId(id) : undefined}
        className={clsx(controlClass, "field-sizing-content max-h-[60dvh] min-h-24 resize-y py-2")}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
    </FieldFrame>
  );
}

export function SelectField({
  label,
  hint,
  warning,
  className,
  onChange,
  children,
  ...props
}: ValueProps<SelectHTMLAttributes<HTMLSelectElement>>) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, hint, warning, className }}>
      <select
        id={id}
        aria-describedby={hint || warning ? noteId(id) : undefined}
        className={clsx(controlClass, controlHeight, "pr-8")}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      >
        {children}
      </select>
    </FieldFrame>
  );
}

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ label, checked, onChange }: CheckboxProps) {
  return (
    <label className="flex w-fit cursor-pointer items-center gap-2 py-0.5 pointer-coarse:py-2.5">
      <input
        type="checkbox"
        className="size-4 shrink-0 accent-primary"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
    </label>
  );
}
