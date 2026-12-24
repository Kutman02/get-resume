import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-frame-raised pointer-coarse:h-11"
    >
      <ArrowLeft size={18} aria-hidden />
      {label}
    </Link>
  );
}
