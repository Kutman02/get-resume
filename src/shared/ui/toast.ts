/** Короткие сообщения внизу экрана. Показать: showToast({ message }). */
export interface Toast {
  id: number;
  message: string;
  tone?: "error";
  action?: { label: string; onClick: () => void };
}

/** Короткое сообщение быстро уходит, длинное успевают прочитать, а кнопку (например «Вернуть») нажать. */
const MIN_VISIBLE_MS = 3500;
const MS_PER_LETTER = 75;
const VISIBLE_WITH_ACTION_MS = 8000;

const getVisibleMs = ({ message, action }: Toast) =>
  action ? VISIBLE_WITH_ACTION_MS : Math.max(MIN_VISIBLE_MS, message.length * MS_PER_LETTER);

let current: Toast | null = null;
let timer: number | undefined;
let nextId = 1;
const listeners = new Set<() => void>();

function set(toast: Toast | null) {
  window.clearTimeout(timer);
  current = toast;
  if (toast) timer = window.setTimeout(() => set(null), getVisibleMs(toast));
  listeners.forEach((listener) => listener());
}

export const showToast = (toast: Omit<Toast, "id">) => set({ ...toast, id: nextId++ });
export const hideToast = () => set(null);

export const toastStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  get: () => current,
};
