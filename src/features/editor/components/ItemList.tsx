import clsx from "clsx";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button, IconButton } from "@/shared/ui";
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
  const { items, add, change, move, remove } = field;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  function addItem() {
    const item = createItem();
    add(item);
    setOpenId(item.id);
  }

  return (
    <div>
      {items.length === 0 && <p className="mb-4 text-muted">{emptyHint}</p>}
      <ul className="space-y-2">
        {items.map((item, index) => {
          const isOpen = item.id === openId;
          const title = getTitle(item) || "Новая запись";
          return (
            <li key={item.id} className="rounded-lg border border-line">
              <div className="flex items-center gap-0.5 pr-1.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-3 py-2.5 text-left"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <ChevronDown
                    size={16}
                    aria-hidden
                    className={clsx("shrink-0 text-muted transition-transform", !isOpen && "-rotate-90")}
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{title}</span>
                    {!isOpen && getSubtitle?.(item) && (
                      <span className="block truncate text-[13px] text-muted">
                        {getSubtitle(item)}
                      </span>
                    )}
                  </span>
                </button>
                {items.length > 1 && (
                  <>
                    <IconButton
                      icon={ChevronUp}
                      label={`Выше: ${title}`}
                      disabled={index === 0}
                      onClick={() => move(index, -1)}
                    />
                    <IconButton
                      icon={ChevronDown}
                      label={`Ниже: ${title}`}
                      disabled={index === items.length - 1}
                      onClick={() => move(index, 1)}
                    />
                  </>
                )}
                <IconButton
                  icon={Trash2}
                  tone="danger"
                  label={`Удалить: ${title}`}
                  onClick={() => remove(index, removedMessage)}
                />
              </div>
              {isOpen && (
                <div className="border-t border-line p-3">
                  {renderForm(item, (patch) => change(item.id, patch))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <Button className={clsx(items.length > 0 && "mt-3")} onClick={addItem}>
        <Plus size={16} aria-hidden />
        {addLabel}
      </Button>
    </div>
  );
}
