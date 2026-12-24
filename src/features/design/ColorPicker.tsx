import clsx from "clsx";
import { Check, Pipette } from "lucide-react";
import { ACCENTS, documentText, getAccentColor } from "@/document";
import { ACCENT_IDS } from "@/entities/resume";
import { designText } from "./messages";

interface ColorPickerProps {
  /** Готовый цвет или свой "#rrggbb". */
  value: string;
  onChange: (accent: string) => void;
}

const swatchClass =
  "flex size-7 items-center justify-center rounded-full transition-transform hover:scale-110 pointer-coarse:size-10";

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  const t = designText();
  const { accents } = documentText();
  const isCustom = value.startsWith("#");
  return (
    <div role="group" aria-label={t.color} className="flex flex-wrap items-center gap-2">
      {ACCENT_IDS.map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === value}
          aria-label={accents[id]}
          title={accents[id]}
          className={clsx(swatchClass, "text-white")}
          style={{ backgroundColor: ACCENTS[id] }}
          onClick={() => onChange(id)}
        >
          {id === value && <Check size={16} aria-hidden />}
        </button>
      ))}
      <label
        title={t.ownColor}
        className={clsx(
          swatchClass,
          "relative cursor-pointer border has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
          isCustom ? "border-ink" : "border-dashed border-muted text-muted",
        )}
        style={isCustom ? { backgroundColor: value } : undefined}
      >
        {!isCustom && <Pipette size={14} aria-hidden />}
        <input
          type="color"
          aria-label={t.ownColor}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
          value={getAccentColor(value)}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}
