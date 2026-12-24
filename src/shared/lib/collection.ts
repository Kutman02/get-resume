import { findTextChange } from "./textChange";

/**
 * Список записей, который сам сохраняется в браузере.
 * На нём работают и резюме, и вакансии: хранение, автосохранение, отмена и вкладки описаны один раз.
 *
 * Каждая запись лежит в localStorage под своим ключом: правка одной не переписывает остальные,
 * и две открытые вкладки не затирают работу друг друга.
 */
export interface CollectionItem {
  id: string;
  updatedAt: string;
}

export type SaveStatus = "saved" | "saving" | "failed";

interface CollectionOptions<T> {
  /** Начало ключа в localStorage. */
  prefix: string;
  /** Проверяет прочитанное. null означает, что запись повреждена. */
  parse: (raw: unknown) => T | null;
  /** Выполняется один раз перед первым чтением, например перенос старых данных. */
  beforeLoad?: (write: (item: T) => void) => void;
}

export interface UpdateOptions {
  /** false: служебное изменение, «Отменить» его не заметит. */
  undoable?: boolean;
}

const SAVE_DELAY_MS = 250;
/** Буквы, набранные в одном поле без паузы, отменяются одним шагом. */
const UNDO_GROUP_MS = 900;
const UNDO_LIMIT = 100;

interface History<T> {
  past: T[];
  future: T[];
  lastEditAt: number;
  /** Поле, в котором печатали последним. */
  lastField: string | null;
}

export function createCollection<T extends CollectionItem>({
  prefix,
  parse,
  beforeLoad,
}: CollectionOptions<T>) {
  const keyOf = (id: string) => prefix + id;
  const byNewest = (a: T, b: T) => b.updatedAt.localeCompare(a.updatedAt);
  const write = (item: T) => localStorage.setItem(keyOf(item.id), JSON.stringify(item));

  function read(key: string): T | null {
    try {
      return parse(JSON.parse(localStorage.getItem(key) ?? "null"));
    } catch {
      return null;
    }
  }

  function load(): T[] {
    try {
      beforeLoad?.(write);
      return Object.keys(localStorage)
        .filter((key) => key.startsWith(prefix))
        .map(read)
        .filter((item) => item !== null)
        .sort(byNewest);
    } catch {
      // Хранилище запрещено настройками браузера: приложение работает, но без сохранения.
      return [];
    }
  }

  let items = load();
  let status: SaveStatus = "saved";
  let timer: number | undefined;
  const unsaved = new Set<string>();
  const histories = new Map<string, History<T>>();
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());

  function flush(): void {
    window.clearTimeout(timer);
    if (unsaved.size === 0) return;
    try {
      for (const id of unsaved) {
        const item = items.find((candidate) => candidate.id === id);
        if (item) write(item);
        unsaved.delete(id);
      }
      status = "saved";
    } catch {
      status = "failed";
    }
    notify();
  }

  function scheduleSave(id: string): void {
    unsaved.add(id);
    status = "saving";
    window.clearTimeout(timer);
    timer = window.setTimeout(flush, SAVE_DELAY_MS);
  }

  function replace(next: T): void {
    items = items.map((item) => (item.id === next.id ? next : item));
    scheduleSave(next.id);
  }

  function historyOf(id: string): History<T> {
    let history = histories.get(id);
    if (!history) {
      history = { past: [], future: [], lastEditAt: 0, lastField: null };
      histories.set(id, history);
    }
    return history;
  }

  /** Переходит на шаг назад или вперёд: снимок берём из from, текущее состояние кладём в to. */
  function travel(id: string, from: "past" | "future", to: "past" | "future"): void {
    const history = historyOf(id);
    const current = items.find((item) => item.id === id);
    const target = history[from].pop();
    if (!current || !target) return;
    history[to].push(current);
    history.lastEditAt = 0;
    replace({ ...target, updatedAt: new Date().toISOString() });
    notify();
  }

  // Вкладку закрыли или свернули раньше, чем сработала отложенная запись.
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });

  // Запись изменили в другой вкладке.
  window.addEventListener("storage", (event) => {
    if (!event.key?.startsWith(prefix)) return;
    const id = event.key.slice(prefix.length);
    if (unsaved.has(id)) return;
    const incoming = event.newValue ? read(event.key) : null;
    const others = items.filter((item) => item.id !== id);
    items = (incoming ? [...others, incoming] : others).sort(byNewest);
    histories.delete(id);
    notify();
  });

  return {
    subscribe(listener: () => void): () => void {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getAll: () => items,
    getStatus: () => status,

    add(...added: T[]): void {
      items = [...added, ...items].sort(byNewest);
      added.forEach((item) => scheduleSave(item.id));
      notify();
    },

    update(id: string, change: (current: T) => T, { undoable = true }: UpdateOptions = {}): void {
      const current = items.find((item) => item.id === id);
      if (!current) return;
      const next = change(current);
      if (next === current) return;
      if (undoable) {
        const history = historyOf(id);
        const now = Date.now();
        const field = findTextChange(current, next);
        const isSameTyping =
          field !== null &&
          field === history.lastField &&
          now - history.lastEditAt < UNDO_GROUP_MS;
        if (!isSameTyping) {
          history.past = [...history.past.slice(1 - UNDO_LIMIT), current];
        }
        history.lastEditAt = now;
        history.lastField = field;
        history.future = [];
      }
      replace({ ...next, updatedAt: new Date().toISOString() });
      notify();
    },

    remove(id: string): void {
      items = items.filter((item) => item.id !== id);
      unsaved.delete(id);
      localStorage.removeItem(keyOf(id));
      notify();
    },

    undo: (id: string) => travel(id, "past", "future"),
    redo: (id: string) => travel(id, "future", "past"),
    canUndo: (id: string) => (histories.get(id)?.past.length ?? 0) > 0,
    canRedo: (id: string) => (histories.get(id)?.future.length ?? 0) > 0,
  };
}
