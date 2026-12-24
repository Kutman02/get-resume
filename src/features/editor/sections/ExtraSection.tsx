import { Trash2 } from "lucide-react";
import {
  createExtraItem,
  extraSectionId,
  type ExtraSection as ExtraSectionData,
  type Resume,
} from "@/entities/resume";
import { insertAt } from "@/shared/lib/arrays";
import { Button, showToast, TextField } from "@/shared/ui";
import { DescriptionField } from "../components/DescriptionField";
import { ItemList } from "../components/ItemList";
import { useEditor } from "../EditorContext";
import { useListField } from "../useListField";

const patchExtra = (resume: Resume, id: string, patch: Partial<ExtraSectionData>): Resume => ({
  ...resume,
  extras: resume.extras.map((extra) => (extra.id === id ? { ...extra, ...patch } : extra)),
});

/** Раздел, который человек придумал сам: проекты, курсы, права, награды. */
export function ExtraSection({ extra }: { extra: ExtraSectionData }) {
  const { update, open } = useEditor();
  const field = useListField(
    (current) => current.extras.find((item) => item.id === extra.id)?.items ?? [],
    (current, items) => patchExtra(current, extra.id, { items }),
  );

  function removeSection() {
    let index = 0;
    open("contacts");
    update((current) => {
      index = current.extras.findIndex((item) => item.id === extra.id);
      return { ...current, extras: current.extras.filter((item) => item.id !== extra.id) };
    });
    showToast({
      message: `Раздел удалён: ${extra.title}`,
      action: {
        label: "Вернуть",
        onClick: () => {
          update((current) => ({ ...current, extras: insertAt(current.extras, index, extra) }));
          open(extraSectionId(extra));
        },
      },
    });
  }

  return (
    <div className="space-y-5">
      <TextField
        label="Название раздела"
        value={extra.title}
        onChange={(title) => update((current) => patchExtra(current, extra.id, { title }))}
      />
      <ItemList
        field={field}
        createItem={createExtraItem}
        addLabel="Добавить запись"
        emptyHint="Добавьте первую запись. Обязательно только название."
        removedMessage="Запись удалена"
        getTitle={(item) => item.title}
        getSubtitle={(item) => item.subtitle}
        renderForm={(item, change) => (
          <div className="space-y-4">
            <TextField label="Название" value={item.title} onChange={(title) => change({ title })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Место или роль"
                value={item.subtitle}
                onChange={(subtitle) => change({ subtitle })}
              />
              <TextField
                label="Когда"
                placeholder="2025"
                value={item.period}
                onChange={(period) => change({ period })}
              />
            </div>
            <TextField
              label="Ссылка"
              type="url"
              inputMode="url"
              value={item.link}
              onChange={(link) => change({ link })}
            />
            <DescriptionField
              label="Описание"
              value={item.description}
              onChange={(description) => change({ description })}
            />
          </div>
        )}
      />
      <Button variant="danger" onClick={removeSection}>
        <Trash2 size={16} aria-hidden />
        Удалить раздел
      </Button>
    </div>
  );
}
