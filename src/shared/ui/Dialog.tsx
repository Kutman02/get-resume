import { X } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";
import { IconButton } from "./IconButton";
import { uiText } from "./messages";

interface DialogProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Окно поверх приложения. Открыто, пока отрисовано; фокус и Esc обрабатывает сам браузер. */
export function Dialog({ title, onClose, children }: DialogProps) {
  // Содержимое рисуем, когда окно уже видно: иначе обрезка фото измерит нулевые размеры,
  // а фокус уйдёт с нужного поля на кнопку «Закрыть».
  const [isShown, setIsShown] = useState(false);
  const ref = useCallback((dialog: HTMLDialogElement | null) => {
    if (!dialog) return;
    dialog.showModal();
    setIsShown(true);
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-xl bg-panel p-0 text-ink"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Нажатие мимо окна попадает в сам <dialog>, а не в его содержимое.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 className="text-lg leading-6 font-semibold">{title}</h2>
          <IconButton icon={X} label={uiText().close} className="-mt-1 -mr-1.5" onClick={onClose} />
        </div>
        {isShown && children}
      </div>
    </dialog>
  );
}
