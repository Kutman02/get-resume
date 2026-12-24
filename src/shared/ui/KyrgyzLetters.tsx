import { uiText } from "./messages";

const LETTERS = ["ң", "ө", "ү"];

/** Вставляет букву туда, где стоит курсор. */
function insertLetter(letter: string, isShift: boolean): void {
  const field = document.activeElement;
  const isTextField =
    field instanceof HTMLTextAreaElement ||
    (field instanceof HTMLInputElement && ["text", "search"].includes(field.type));
  if (!isTextField) return;

  const start = field.selectionStart ?? field.value.length;
  const isUpperCase = isShift || start === 0;
  field.setRangeText(
    isUpperCase ? letter.toUpperCase() : letter,
    start,
    field.selectionEnd ?? start,
    "end",
  );
  // React узнаёт о новом тексте из этого события, как при обычном вводе.
  field.dispatchEvent(new InputEvent("input", { bubbles: true, data: letter }));
}

/** Буквы, которых нет на русской клавиатуре. На телефоне не нужны: там кыргызская раскладка встроена. */
export function KyrgyzLetters() {
  const t = uiText();
  return (
    <div role="group" aria-label={t.letters} className="flex gap-0.5 pointer-coarse:hidden">
      {LETTERS.map((letter) => (
        <button
          key={letter}
          type="button"
          tabIndex={-1}
          title={t.letterHint}
          className="size-7 rounded-md bg-field font-medium transition-colors hover:bg-line active:bg-marker"
          // Иначе поле потеряет фокус и буква никуда не попадёт.
          onMouseDown={(event) => event.preventDefault()}
          onClick={(event) => insertLetter(letter, event.shiftKey)}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
