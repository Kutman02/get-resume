import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BRAND } from "@/shared/config/brand";

/** Верхняя полоса приложения. */
export function AppBar({ children }: { children?: ReactNode }) {
  return (
    <header className="on-frame flex h-14 shrink-0 items-center gap-2 bg-frame px-3 text-white sm:px-4">
      {children}
    </header>
  );
}

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 rounded-lg">
      <img src="./icon.svg" alt="" className="size-8" />
      <span className="leading-4">
        <span className="block text-[15px] font-semibold">{BRAND.name}</span>
        <span className="block text-xs text-frame-text">{BRAND.owner}</span>
      </span>
    </Link>
  );
}
