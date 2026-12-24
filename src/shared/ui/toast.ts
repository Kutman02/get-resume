/** Короткие сообщения внизу экрана. Показать: showToast({ message }). */
export interface Toast {
  id: number;
  message: string;
  tone?: "error";
  action?: { label: string; onClick: () => void };
}

const VISIBLE_MS = 7000;

let current: Toast | null = null;
let timer: number | undefined;
let nextId = 1;
const listeners = new Set<() => void>();

function set(toast: Toast | null) {
  window.clearTimeout(timer);
  current = toast;
  if (toast) timer = window.setTimeout(() => set(null), VISIBLE_MS);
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
