import { Trash2 } from "lucide-react";
import {
  createExtraItem,
  extraSectionId,
  type ExtraSection as ExtraSectionData,
  type Resume,
} from "@/entities/resume";
import { restoreAt } from "@/shared/lib/arrays";
import { Button, showToast, TextField } from "@/shared/ui";
import { DescriptionField } from "../components/DescriptionField";
import { ItemList } from "../components/ItemList";
import { useEditor } from "../EditorContext";
import { editorText } from "../messages";
import { useListField } from "../useListField";
import { sectionText } from "./messages";

const patchExtra = (resume: Resume, id: string, patch: Partial<ExtraSectionData>): Resume => ({
  ...resume,
  extras: resume.extras.map((extra) => (extra.id === id ? { ...extra, ...patch } : extra)),
});

/** Раздел, который человек придумал сам: проекты, курсы, права, награды. */
export function ExtraSection({ extra }: { extra: ExtraSectionData }) {
  const t = sectionText().extra;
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
      message: t.sectionRemoved(extra.title),
      action: {
        label: editorText().restore,
        onClick: () => {
          update((current) => ({ ...current, extras: restoreAt(current.extras, index, extra) }));
          open(extraSectionId(extra));
        },
      },
    });
  }

  return (
    <div className="space-y-3">
      <TextField
        label={t.title}
        value={extra.title}
        onChange={(title) => update((current) => patchExtra(current, extra.id, { title }))}
      />
      <ItemList
        field={field}
        createItem={createExtraItem}
        addLabel={t.add}
        emptyHint={t.empty}
        removedMessage={t.removed}
        getTitle={(item) => item.title}
        getSubtitle={(item) => item.subtitle}
        renderForm={(item, change) => (
          <div className="space-y-2.5">
            <TextField label={t.itemTitle} value={item.title} onChange={(title) => change({ title })} />
            <div className="grid grid-cols-[3fr_2fr] gap-3">
              <TextField
                label={t.subtitle}
                value={item.subtitle}
                onChange={(subtitle) => change({ subtitle })}
              />
              <TextField
                label={t.period}
                placeholder="2025"
                value={item.period}
                onChange={(period) => change({ period })}
              />
            </div>
            <TextField
              label={t.link}
              type="url"
              inputMode="url"
              value={item.link}
              onChange={(link) => change({ link })}
            />
            <DescriptionField
              label={t.description}
              value={item.description}
              onChange={(description) => change({ description })}
            />
          </div>
        )}
      />
      <Button variant="danger" onClick={removeSection}>
        <Trash2 size={16} aria-hidden />
        {t.removeSection}
      </Button>
    </div>
  );
}
