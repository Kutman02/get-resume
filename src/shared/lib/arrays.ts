/** Меняет элемент местами с соседом. За край списка не выходит. */
export function moveItem<T>(items: T[], index: number, step: -1 | 1): T[] {
  const target = index + step;
  const moved = items[index];
  const neighbour = items[target];
  if (moved === undefined || neighbour === undefined) return items;
  return items.with(index, neighbour).with(target, moved);
}

/** Возвращает удалённый элемент на прежнее место. */
export const insertAt = <T>(items: T[], index: number, item: T): T[] =>
  items.toSpliced(index, 0, item);
