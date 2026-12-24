import clsx from "clsx";
import type { ReactNode } from "react";
import { labelClass, noteId } from "./fieldStyles";

export interface FieldProps {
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

/** Подпись, поле и пояснение под ним. Общая рамка для всех полей. */
export function FieldFrame({ id, label, hint, warning, className, children }: FieldFrameProps) {
  return (
    <div className={clsx("min-w-0", className)}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {(warning || hint) && (
        <p
          id={noteId(id)}
          className={clsx("mt-1 text-[13px] leading-[1.15rem]", warning ? "text-danger" : "text-muted")}
        >
          {warning ?? hint}
        </p>
      )}
    </div>
  );
}
