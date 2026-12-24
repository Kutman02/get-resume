import clsx from "clsx";
import { useState, type InputHTMLAttributes, type KeyboardEvent } from "react";
import { controlClass } from "./fieldStyles";

export interface ComboboxInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** Подходящие варианты для введённого текста. */
  getOptions: (text: string) => string[];
  /** Что сделать с выбранным вариантом. По умолчанию он попадает в поле. */
  onPick?: (option: string) => void;
}

/** Поле с подсказками. Подсказки не ограничивают: можно написать своё. */
export function ComboboxInput({
  id,
  value,
  onChange,
  getOptions,
  onPick = onChange,
  className,
  onKeyDown,
  ...props
}: ComboboxInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const options = isOpen ? getOptions(value) : [];
  const isListShown = options.length > 0;
  const listId = `${id}-options`;

  function close() {
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function pick(option: string) {
    onPick(option);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const active = options[activeIndex];
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isListShown) return setIsOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      // Ещё одно положение, −1, означает «ничего не выбрано, оставить как написано».
      const positions = options.length + 1;
      setActiveIndex(((activeIndex + 1 + step + positions) % positions) - 1);
    } else if (event.key === "Enter" && active) {
      event.preventDefault();
      pick(active);
    } else if (event.key === "Escape" && isListShown) {
      event.preventDefault();
      close();
    } else {
      onKeyDown?.(event);
    }
  }

  return (
    <div className="relative">
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={isListShown}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        className={clsx(controlClass, className)}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setIsOpen(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        onBlur={close}
        {...props}
      />
      {isListShown && (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-30 mt-1 rounded-lg border border-line bg-panel p-1"
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              className="cursor-pointer rounded-md px-2 py-1.5 hover:bg-field aria-selected:bg-marker pointer-coarse:py-2.5"
              // Иначе поле потеряет фокус раньше, чем сработает нажатие.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => pick(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
