import clsx from "clsx";
import { X } from "lucide-react";
import { useSyncExternalStore } from "react";
import { IconButton } from "./IconButton";
import { uiText } from "./messages";
import { hideToast, toastStore } from "./toast";

/** Место, где появляются сообщения: над нижними кнопками, чтобы их не закрывать. Подключается один раз в App. */
export function ToastHost() {
  const toast = useSyncExternalStore(toastStore.subscribe, toastStore.get);
  return (
    <div
      role="status"
      className="on-frame pointer-events-none fixed inset-x-0 bottom-28 z-50 flex justify-center px-4 lg:bottom-16"
    >
      {toast && (
        <div
          key={toast.id}
          className={clsx(
            "pointer-events-auto flex max-w-md items-center gap-2 rounded-lg py-1.5 pr-1.5 pl-4 text-white",
            toast.tone === "error" ? "bg-danger" : "bg-frame",
          )}
        >
          <span className="py-1.5">{toast.message}</span>
          {toast.action && (
            <button
              type="button"
              className="shrink-0 rounded-md px-2.5 py-1.5 font-medium text-marker hover:bg-white/10"
              onClick={() => {
                toast.action?.onClick();
                hideToast();
              }}
            >
              {toast.action.label}
            </button>
          )}
          <IconButton icon={X} label={uiText().close} tone="onFrame" onClick={hideToast} />
        </div>
      )}
    </div>
  );
}
