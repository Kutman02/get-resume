import {
  createExperience,
  formatMonths,
  getItemMonths,
  getTotalMonths,
  type ExperienceItem,
} from "@/entities/resume";
import {
  findProfession,
  getSuggestionLanguage,
  searchCities,
  searchPositions,
} from "@/features/suggestions";
import type { AppLanguage } from "@/shared/i18n";
import { Checkbox, Combobox, TextField, YearMonthField } from "@/shared/ui";
import { DescriptionField } from "../components/DescriptionField";
import { ItemList } from "../components/ItemList";
import { useEditor } from "../EditorContext";
import { useListField } from "../useListField";
import { sectionText } from "./messages";

const describeItem = (item: ExperienceItem) =>
  [item.position && item.company, formatMonths(getItemMonths(item))].filter(Boolean).join(", ");

export function ExperienceSection() {
  const t = sectionText().experience;
  const { resume } = useEditor();
  const field = useListField(
    (current) => current.experience,
    (current, experience) => ({ ...current, experience }),
  );
  const total = formatMonths(getTotalMonths(resume));

  return (
    <>
      <ItemList
        field={field}
        createItem={createExperience}
        addLabel={t.add}
        emptyHint={t.empty}
        removedMessage={t.removed}
        getTitle={(item) => item.position || item.company}
        getSubtitle={describeItem}
        renderForm={(item, change) => (
          <ExperienceForm
            item={item}
            change={change}
            targetPosition={resume.contacts.position}
            language={getSuggestionLanguage(resume.design.language)}
          />
        )}
      />
      {total && <p className="mt-3 text-[13px] text-muted">{t.total(total)}</p>}
    </>
  );
}

interface ExperienceFormProps {
  item: ExperienceItem;
  change: (patch: Partial<ExperienceItem>) => void;
  targetPosition: string;
  /** На каком языке подсказывать. */
  language: AppLanguage;
}

function ExperienceForm({ item, change, targetPosition, language }: ExperienceFormProps) {
  const t = sectionText().experience;
  // Подсказки берём по должности из этой записи: раньше человек мог работать в другой сфере.
  const profession = findProfession(item.position || targetPosition)[language];
  return (
    <div className="space-y-2.5">
      <Combobox
        label={t.position}
        getOptions={(text) => searchPositions(text, language)}
        value={item.position}
        onChange={(position) => change({ position })}
      />
      <div className="grid grid-cols-[3fr_2fr] gap-3">
        <TextField
          label={t.company}
          placeholder={profession.workplace}
          value={item.company}
          onChange={(company) => change({ company })}
        />
        <Combobox
          label={t.city}
          getOptions={(text) => searchCities(text, language)}
          value={item.city}
          onChange={(city) => change({ city })}
        />
      </div>
      <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
        <YearMonthField
          label={t.start}
          value={item.start}
          onChange={(start) => change({ start })}
        />
        <YearMonthField
          label={t.end}
          disabled={item.isCurrent}
          value={item.isCurrent ? "" : item.end}
          onChange={(end) => change({ end })}
        />
      </div>
      <Checkbox
        label={t.isCurrent}
        checked={item.isCurrent}
        onChange={(isCurrent) => change({ isCurrent })}
      />
      <DescriptionField
        label={t.description}
        suggestions={profession.duties}
        value={item.description}
        onChange={(description) => change({ description })}
      />
    </div>
  );
}
