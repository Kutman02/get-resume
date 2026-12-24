import clsx from "clsx";
import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

/** Общий вид полей. На телефоне текст 16px: иначе iPhone приближает страницу при вводе. */
export const controlClass =
  "w-full rounded-lg border border-line bg-field px-3 text-base text-ink transition-colors placeholder:text-muted/70 hover:border-muted/60 focus:border-primary focus:bg-panel focus:outline-2 focus:outline-offset-0 focus:outline-primary/25 md:text-sm";

interface FieldProps {
  label: string;
  /** Подсказка под полем. */
  hint?: ReactNode;
  /** Замечание. Ввод оно не блокирует. */
  warning?: string;
}

interface FieldFrameProps extends FieldProps {
  id: string;
  className?: string;
  children: ReactNode;
}

const describedBy = (id: string, { hint, warning }: FieldProps) =>
  hint || warning ? `${id}-note` : undefined;

function FieldFrame({ id, label, hint, warning, className, children }: FieldFrameProps) {
  return (
    <div className={clsx("min-w-0", className)}>
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
      </label>
      {children}
      {(warning || hint) && (
        <p
          id={`${id}-note`}
          className={clsx("mt-1 text-[13px]", warning ? "text-danger" : "text-muted")}
        >
          {warning ?? hint}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = FieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> & {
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
}: TextFieldProps) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, hint, warning, className }}>
      <input
        id={id}
        type="text"
        aria-describedby={describedBy(id, { label, hint, warning })}
        className={clsx(controlClass, "h-10 pointer-coarse:h-11")}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
    </FieldFrame>
  );
}

type TextAreaProps = FieldProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange" | "value"> & {
    value: string;
    onChange: (value: string) => void;
  };

export function TextArea({ label, hint, warning, className, onChange, ...props }: TextAreaProps) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, hint, warning, className }}>
      <textarea
        id={id}
        rows={5}
        aria-describedby={describedBy(id, { label, hint, warning })}
        className={clsx(controlClass, "field-sizing-content max-h-96 min-h-28 resize-y py-2")}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
    </FieldFrame>
  );
}

type SelectFieldProps = FieldProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange" | "value"> & {
    value: string;
    onChange: (value: string) => void;
  };

export function SelectField({
  label,
  hint,
  warning,
  className,
  onChange,
  children,
  ...props
}: SelectFieldProps) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, hint, warning, className }}>
      <select
        id={id}
        aria-describedby={describedBy(id, { label, hint, warning })}
        className={clsx(controlClass, "h-10 pr-8 pointer-coarse:h-11")}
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
    <label className="flex w-fit cursor-pointer items-center gap-2 py-1">
      <input
        type="checkbox"
        className="size-4 accent-primary"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
    </label>
  );
}
