import clsx from "clsx";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button, IconButton, SortableList } from "@/shared/ui";
import { editorText } from "../messages";
import type { ListField } from "../useListField";

interface ItemListProps<T extends { id: string }> {
  field: ListField<T>;
  createItem: () => T;
  addLabel: string;
  /** Что увидит человек, пока записей нет. */
  emptyHint: string;
  removedMessage: string;
  getTitle: (item: T) => string;
  getSubtitle?: (item: T) => string;
  renderForm: (item: T, change: (patch: Partial<T>) => void) => ReactNode;
}

/** Список записей: одна раскрыта для правки, остальные свёрнуты в строку. */
export function ItemList<T extends { id: string }>({
  field,
  createItem,
  addLabel,
  emptyHint,
  removedMessage,
  getTitle,
  getSubtitle,
  renderForm,
}: ItemListProps<T>) {
  const t = editorText();
  const { items, add, change, move, remove } = field;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const labelOf = (item: T) => getTitle(item) || t.newItem;

  function addItem() {
    const item = createItem();
    add(item);
    setOpenId(item.id);
  }

  return (
    <div>
      {items.length === 0 && <p className="mb-3 text-muted">{emptyHint}</p>}
      <SortableList
        items={items}
        getId={(item) => item.id}
        getLabel={labelOf}
        onMove={move}
        className="space-y-1.5"
        itemClassName="rounded-lg border border-line"
      >
        {(item, handle) => {
          const isOpen = item.id === openId;
          const title = labelOf(item);
          const subtitle = getSubtitle?.(item);
          return (
            <>
              <div className="flex items-center pr-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex min-w-0 flex-1 items-center gap-2 rounded-lg py-1.5 pr-2 pl-2.5 text-left pointer-coarse:py-2.5"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <ChevronDown
                    size={16}
                    aria-hidden
                    className={clsx("shrink-0 text-muted transition-transform", !isOpen && "-rotate-90")}
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{title}</span>
                    {subtitle && (
                      <span className="block truncate text-[13px] leading-4 text-muted">{subtitle}</span>
                    )}
                  </span>
                </button>
                {handle}
                <IconButton
                  icon={Trash2}
                  tone="danger"
                  label={t.removeItem(title)}
                  onClick={() => remove(items.indexOf(item), removedMessage)}
                />
              </div>
              {isOpen && (
                <div className="border-t border-line px-2.5 pt-2 pb-3">
                  {renderForm(item, (patch) => change(item.id, patch))}
                </div>
              )}
            </>
          );
        }}
      </SortableList>
      <Button className={clsx(items.length > 0 && "mt-2")} onClick={addItem}>
        <Plus size={16} aria-hidden />
        {addLabel}
      </Button>
    </div>
  );
}
