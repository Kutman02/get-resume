import clsx from "clsx";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { ACCENTS, DENSITIES, DOCUMENT_LABELS, FONTS, TEMPLATES } from "@/document";
import {
  ACCENT_IDS,
  countSectionEntries,
  DENSITY_IDS,
  DOCUMENT_LANGUAGES,
  FONT_IDS,
  getBodyOrder,
  getSectionTitle,
  TEMPLATE_IDS,
  type Design,
  type Resume,
} from "@/entities/resume";
import { Sheet } from "@/features/preview";
import { moveItem } from "@/shared/lib/arrays";
import { IconButton, Segmented } from "@/shared/ui";

interface DesignPanelProps {
  resume: Resume;
  update: (change: (current: Resume) => Resume) => void;
}

/** Шаблон, цвет, шрифт и порядок разделов. */
export function DesignPanel({ resume, update }: DesignPanelProps) {
  const { design } = resume;
  const change = (patch: Partial<Design>) =>
    update((current) => ({ ...current, design: { ...current.design, ...patch } }));

  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-2 font-medium">Шаблон</legend>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TEMPLATE_IDS.map((id) => {
            const isSelected = id === design.template;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                className="group text-center"
                onClick={() => change({ template: id })}
              >
                <span
                  className={clsx(
                    "block outline-2 outline-offset-2 transition-colors",
                    isSelected ? "outline-primary" : "outline-transparent group-hover:outline-line",
                  )}
                >
                  <span className="block" inert>
                    <Sheet
                      firstPageOnly
                      showExamples
                      resume={{ ...resume, design: { ...design, template: id } }}
                    />
                  </span>
                </span>
                <span className={clsx("mt-2 block text-[13px]", isSelected && "font-semibold")}>
                  {TEMPLATES[id].label}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-medium">Цвет</legend>
        <div className="flex flex-wrap gap-2.5">
          {ACCENT_IDS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === design.accent}
              aria-label={ACCENTS[id].label}
              title={ACCENTS[id].label}
              className="flex size-9 items-center justify-center rounded-full text-white pointer-coarse:size-11"
              style={{ backgroundColor: ACCENTS[id].color }}
              onClick={() => change({ accent: id })}
            >
              {id === design.accent && <Check size={18} aria-hidden />}
            </button>
          ))}
        </div>
      </fieldset>

      <Segmented
        label="Шрифт"
        value={design.font}
        options={FONT_IDS.map((value) => ({ value, label: FONTS[value].label }))}
        onChange={(font) => change({ font })}
      />
      <Segmented
        label="Размер текста"
        value={design.density}
        options={DENSITY_IDS.map((value) => ({ value, label: DENSITIES[value].label }))}
        onChange={(density) => change({ density })}
      />
      <Segmented
        label="Язык заголовков"
        value={design.language}
        options={DOCUMENT_LANGUAGES.map((value) => ({
          value,
          label: DOCUMENT_LABELS[value].name,
        }))}
        onChange={(language) => change({ language })}
      />
      <SectionOrder resume={resume} update={update} />
    </div>
  );
}

function SectionOrder({ resume, update }: DesignPanelProps) {
  const order = getBodyOrder(resume);
  return (
    <div>
      <h2 className="mb-1 font-medium">Порядок разделов</h2>
      <p className="mb-2 text-[13px] text-muted">
        Самое важное ставьте выше. Пустые разделы в PDF не попадают.
      </p>
      <ol className="divide-y divide-line rounded-lg border border-line">
        {order.map((id, index) => {
          const title = getSectionTitle(resume, id);
          return (
            <li key={id} className="flex items-center py-1 pr-1.5 pl-3">
              <span
                className={clsx(
                  "min-w-0 flex-1 truncate",
                  countSectionEntries(resume, id) === 0 && "text-muted",
                )}
              >
                {title}
              </span>
              <IconButton
                icon={ChevronUp}
                label={`Выше: ${title}`}
                disabled={index === 0}
                onClick={() => update((current) => ({ ...current, order: moveItem(order, index, -1) }))}
              />
              <IconButton
                icon={ChevronDown}
                label={`Ниже: ${title}`}
                disabled={index === order.length - 1}
                onClick={() => update((current) => ({ ...current, order: moveItem(order, index, 1) }))}
              />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
