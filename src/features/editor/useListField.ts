import type { Resume } from "@/entities/resume";
import { moveItem, restoreAt } from "@/shared/lib/arrays";
import { showToast } from "@/shared/ui";
import { useEditor } from "./EditorContext";
import { editorText } from "./messages";

/** Действия со списком записей: опыт, образование, языки, свои разделы. */
export interface ListField<T extends { id: string }> {
  items: T[];
  add: (item: T) => void;
  change: (id: string, patch: Partial<T>) => void;
  move: (from: number, to: number) => void;
  /** Удаляет запись и предлагает её вернуть. */
  remove: (index: number, message: string) => void;
}

/**
 * get и set говорят, где в резюме лежит список.
 * Пример: useListField((r) => r.education, (r, education) => ({ ...r, education }))
 */
export function useListField<T extends { id: string }>(
  get: (resume: Resume) => T[],
  set: (resume: Resume, items: T[]) => Resume,
): ListField<T> {
  const { resume, update } = useEditor();
  const items = get(resume);
  const edit = (change: (items: T[]) => T[]) =>
    update((current) => set(current, change(get(current))));

  return {
    items,
    add: (item) => edit((list) => [...list, item]),
    change: (id, patch) =>
      edit((list) => list.map((item) => (item.id === id ? { ...item, ...patch } : item))),
    move: (from, to) => edit((list) => moveItem(list, from, to)),
    remove(index, message) {
      const removed = items[index];
      if (!removed) return;
      edit((list) => list.filter((item) => item.id !== removed.id));
      showToast({
        message,
        action: {
          label: editorText().restore,
          onClick: () => edit((list) => restoreAt(list, index, removed)),
        },
      });
    },
  };
}
