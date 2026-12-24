import type { Resume } from "@/entities/resume";
import { insertAt, moveItem } from "@/shared/lib/arrays";
import { showToast } from "@/shared/ui";
import { useEditor } from "./EditorContext";

/** Действия со списком записей: опыт, образование, языки, свои разделы. */
export interface ListField<T extends { id: string }> {
  items: T[];
  add: (item: T) => void;
  change: (id: string, patch: Partial<T>) => void;
  move: (index: number, step: -1 | 1) => void;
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
    move: (index, step) => edit((list) => moveItem(list, index, step)),
    remove(index, message) {
      const removed = items[index];
      if (!removed) return;
      edit((list) => list.filter((item) => item.id !== removed.id));
      showToast({
        message,
        action: {
          label: "Вернуть",
          onClick: () => edit((list) => insertAt(list, index, removed)),
        },
      });
    },
  };
}
