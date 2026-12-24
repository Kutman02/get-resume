import clsx from "clsx";
import { documentText } from "@/document";
import { TEMPLATE_IDS, type Resume, type TemplateId } from "@/entities/resume";
import { Sheet } from "@/features/preview";
import { designText } from "./messages";

interface TemplatePickerProps {
  resume: Resume;
  onChange: (template: TemplateId) => void;
}

/** Миниатюры показывают резюме самого человека, а не чужой пример. */
export function TemplatePicker({ resume, onChange }: TemplatePickerProps) {
  const { design } = resume;
  const { templates } = documentText();
  return (
    <div role="group" aria-label={designText().template} className="grid grid-cols-4 gap-x-3 gap-y-2.5">
      {TEMPLATE_IDS.map((id) => {
        const isSelected = id === design.template;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={isSelected}
            className="group flex min-w-0 flex-col text-center"
            onClick={() => onChange(id)}
          >
            <span
              className={clsx(
                "block w-full outline-2 outline-offset-2 transition-colors",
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
            <span
              className={clsx("mt-1.5 block w-full text-xs leading-4", isSelected && "font-semibold")}
            >
              {templates[id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
