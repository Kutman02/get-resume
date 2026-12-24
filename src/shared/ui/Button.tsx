import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "marker" | "outline" | "quiet" | "danger" | "onFrame";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-strong",
  marker: "bg-marker text-ink hover:bg-[#ffd91f]",
  outline: "border border-line bg-panel text-ink hover:border-primary hover:text-primary",
  quiet: "text-primary hover:bg-field",
  danger: "text-danger hover:bg-danger/10",
  onFrame: "text-white hover:bg-frame-raised",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({
  variant = "outline",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 font-medium whitespace-nowrap transition-colors pointer-coarse:h-11",
        "disabled:cursor-default disabled:opacity-50",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
