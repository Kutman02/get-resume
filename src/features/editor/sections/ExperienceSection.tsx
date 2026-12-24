import { createExperience, type ExperienceItem } from "@/entities/resume";
import { findProfession } from "@/features/suggestions";
import { Checkbox, TextField, YearMonthField } from "@/shared/ui";
import { DescriptionField } from "../components/DescriptionField";
import { ItemList } from "../components/ItemList";
import { useEditor } from "../EditorContext";
import { useListField } from "../useListField";

export function ExperienceSection() {
  const { resume } = useEditor();
  const field = useListField(
    (current) => current.experience,
    (current, experience) => ({ ...current, experience }),
  );

  return (
    <ItemList
      field={field}
      createItem={createExperience}
      addLabel="Добавить место работы"
      emptyHint="Начните с последнего места работы. Подойдут и подработка, и практика. Если опыта пока нет, пропустите этот раздел."
      removedMessage="Место работы удалено"
      getTitle={(item) => item.position || item.company}
      getSubtitle={(item) => (item.position ? item.company : "")}
      renderForm={(item, change) => (
        <ExperienceForm item={item} change={change} targetPosition={resume.contacts.position} />
      )}
    />
  );
}

interface ExperienceFormProps {
  item: ExperienceItem;
  change: (patch: Partial<ExperienceItem>) => void;
  targetPosition: string;
}

function ExperienceForm({ item, change, targetPosition }: ExperienceFormProps) {
  // Подсказки берём по должности из этой записи: раньше человек мог работать в другой сфере.
  const profession = findProfession(item.position || targetPosition);
  return (
    <div className="space-y-4">
      <TextField
        label="Должность"
        value={item.position}
        onChange={(position) => change({ position })}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Где работали"
          placeholder={profession.workplace}
          value={item.company}
          onChange={(company) => change({ company })}
        />
        <TextField label="Город" value={item.city} onChange={(city) => change({ city })} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <YearMonthField
          label="Начало"
          value={item.start}
          onChange={(start) => change({ start })}
        />
        <YearMonthField
          label="Окончание"
          disabled={item.isCurrent}
          value={item.isCurrent ? "" : item.end}
          onChange={(end) => change({ end })}
        />
      </div>
      <Checkbox
        label="Работаю здесь сейчас"
        checked={item.isCurrent}
        onChange={(isCurrent) => change({ isCurrent })}
      />
      <DescriptionField
        label="Что делали и чего добились"
        suggestions={profession.duties}
        value={item.description}
        onChange={(description) => change({ description })}
      />
    </div>
  );
}
