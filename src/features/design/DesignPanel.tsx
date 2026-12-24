import { DOCUMENT_LABELS, documentText } from "@/document";
import {
  DENSITY_IDS,
  DOCUMENT_LANGUAGES,
  FONT_IDS,
  type Design,
  type DocumentLanguage,
  type Resume,
} from "@/entities/resume";
import { translateResume } from "@/features/suggestions";
import { Segmented, showToast } from "@/shared/ui";
import { ColorPicker } from "./ColorPicker";
import { designText } from "./messages";
import { SectionOrder } from "./SectionOrder";
import { TemplatePicker } from "./TemplatePicker";

interface DesignPanelProps {
  resume: Resume;
  update: (change: (current: Resume) => Resume) => void;
}

/** Вид листа и язык резюме. */
export function DesignPanel({ resume, update }: DesignPanelProps) {
  const t = designText();
  const { fonts, densities } = documentText();
  const { design } = resume;
  const change = (patch: Partial<Design>) =>
    update((current) => ({ ...current, design: { ...current.design, ...patch } }));

  /** Вместе с заголовками переводим то, что человек выбрал из подсказок. */
  function changeLanguage(language: DocumentLanguage) {
    const translated = language === "en" ? resume : translateResume(resume, language);
    update(() => ({ ...translated, design: { ...design, language } }));
    if (JSON.stringify(translated) !== JSON.stringify(resume)) showToast({ message: t.translated });
  }

  return (
    <div className="space-y-4">
      <TemplatePicker resume={resume} onChange={(template) => change({ template })} />
      <ColorPicker value={design.accent} onChange={(accent) => change({ accent })} />
      <Segmented
        label={t.font}
        value={design.font}
        options={FONT_IDS.map((value) => ({ value, label: fonts[value] }))}
        onChange={(font) => change({ font })}
      />
      <Segmented
        label={t.textSize}
        value={design.density}
        options={DENSITY_IDS.map((value) => ({ value, label: densities[value] }))}
        onChange={(density) => change({ density })}
      />
      <Segmented
        label={t.language}
        value={design.language}
        options={DOCUMENT_LANGUAGES.map((value) => ({ value, label: DOCUMENT_LABELS[value].name }))}
        onChange={changeLanguage}
      />
      <SectionOrder
        resume={resume}
        onChange={(order) => update((current) => ({ ...current, order }))}
      />
    </div>
  );
}
