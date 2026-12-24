import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  /** Название действия: его читает программа экранного доступа и видно в подсказке. */
  label: string;
  tone?: "default" | "danger" | "onFrame";
}

const TONES = {
  default: "text-muted hover:bg-field hover:text-ink",
  danger: "text-muted hover:bg-danger/10 hover:text-danger",
  onFrame: "text-white hover:bg-frame-raised",
};

export function IconButton({
  icon: Icon,
  label,
  tone = "default",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={clsx(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors pointer-coarse:size-11",
        "disabled:cursor-default disabled:opacity-30",
        TONES[tone],
        className,
      )}
      {...props}
    >
      <Icon size={18} aria-hidden />
    </button>
  );
}
