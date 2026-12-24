/** Общий вид полей. На телефоне текст 16px: иначе iPhone приближает страницу при вводе. */
export const controlClass =
  "w-full rounded-lg border border-line bg-field px-2.5 text-base text-ink transition-colors placeholder:text-muted/70 hover:border-muted/60 focus:border-primary focus:bg-panel focus:outline-2 focus:outline-offset-0 focus:outline-primary/25 md:text-sm";

/** Высота однострочных полей: плотно под мышь, крупно под палец. */
export const controlHeight = "h-9 pointer-coarse:h-11";

export const labelClass = "mb-0.5 block text-[13px] text-muted";

export const noteId = (id: string) => `${id}-note`;
