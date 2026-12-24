import { createEducation } from "@/entities/resume";
import { TextField, YearMonthField } from "@/shared/ui";
import { ItemList } from "../components/ItemList";
import { useListField } from "../useListField";

export function EducationSection() {
  const field = useListField(
    (current) => current.education,
    (current, education) => ({ ...current, education }),
  );

  return (
    <ItemList
      field={field}
      createItem={createEducation}
      addLabel="Добавить образование"
      emptyHint="Школа, колледж, университет. Курсы удобнее добавить своим разделом."
      removedMessage="Образование удалено"
      getTitle={(item) => item.institution || item.speciality}
      getSubtitle={(item) => (item.institution ? item.speciality : "")}
      renderForm={(item, change) => (
        <div className="space-y-4">
          <TextField
            label="Учебное заведение"
            value={item.institution}
            onChange={(institution) => change({ institution })}
          />
          <TextField
            label="Специальность"
            value={item.speciality}
            onChange={(speciality) => change({ speciality })}
          />
          <div className="grid grid-cols-2 gap-4">
            <YearMonthField
              yearOnly
              label="Год начала"
              value={item.start}
              onChange={(start) => change({ start })}
            />
            <YearMonthField
              yearOnly
              label="Год окончания"
              value={item.end}
              onChange={(end) => change({ end })}
            />
          </div>
        </div>
      )}
    />
  );
}
