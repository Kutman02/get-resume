import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BRAND } from "@/shared/config/brand";

/** Верхняя полоса приложения. */
export function AppBar({ children }: { children?: ReactNode }) {
  return (
    <header className="on-frame flex h-12 shrink-0 items-center gap-1 bg-frame px-2.5 text-white sm:px-3 pointer-coarse:h-13">
      {children}
    </header>
  );
}

/** Знак и название. На узком телефоне остаётся только знак, иначе не помещаются разделы и язык. */
export function Brand() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2 rounded-lg pr-1">
      <img src="./icon.svg" alt="" className="size-7" />
      <span className="leading-[0.95rem] whitespace-nowrap max-[30rem]:sr-only">
        <span className="block text-sm font-semibold">{BRAND.name}</span>
        <span className="block text-xs text-frame-text">{BRAND.owner}</span>
      </span>
    </Link>
  );
}

/** Название для узкого телефона, где в верхней полосе ему нет места. */
export function BrandNote() {
  return <strong className="block font-medium text-ink min-[30rem]:hidden">{BRAND.fullName}</strong>;
}
