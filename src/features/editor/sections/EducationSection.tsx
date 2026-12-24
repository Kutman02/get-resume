import { createEducation } from "@/entities/resume";
import { TextField, YearMonthField } from "@/shared/ui";
import { ItemList } from "../components/ItemList";
import { useListField } from "../useListField";
import { sectionText } from "./messages";

export function EducationSection() {
  const t = sectionText().education;
  const field = useListField(
    (current) => current.education,
    (current, education) => ({ ...current, education }),
  );

  return (
    <ItemList
      field={field}
      createItem={createEducation}
      addLabel={t.add}
      emptyHint={t.empty}
      removedMessage={t.removed}
      getTitle={(item) => item.institution || item.speciality}
      getSubtitle={(item) => (item.institution ? item.speciality : "")}
      renderForm={(item, change) => (
        <div className="space-y-2.5">
          <TextField
            label={t.institution}
            value={item.institution}
            onChange={(institution) => change({ institution })}
          />
          <TextField
            label={t.speciality}
            value={item.speciality}
            onChange={(speciality) => change({ speciality })}
          />
          <div className="grid grid-cols-2 gap-3">
            <YearMonthField
              yearOnly
              label={t.start}
              value={item.start}
              onChange={(start) => change({ start })}
            />
            <YearMonthField
              yearOnly
              label={t.end}
              value={item.end}
              onChange={(end) => change({ end })}
            />
          </div>
        </div>
      )}
    />
  );
}
