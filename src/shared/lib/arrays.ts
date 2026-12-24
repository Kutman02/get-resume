/** Переносит элемент на новое место. */
export function moveItem<T>(items: T[], from: number, to: number): T[] {
  const moved = items[from];
  if (moved === undefined || from === to) return items;
  return items.toSpliced(from, 1).toSpliced(to, 0, moved);
}

/** Возвращает удалённую запись на прежнее место. Если она уже вернулась, ничего не меняет. */
export const restoreAt = <T extends { id: string }>(items: T[], index: number, item: T): T[] =>
  items.some(({ id }) => id === item.id) ? items : items.toSpliced(index, 0, item);
