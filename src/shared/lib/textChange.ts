type Fields = Record<string, unknown>;

const isObject = (value: unknown): value is Fields => typeof value === "object" && value !== null;

/**
 * Если между двумя версиями изменилась ровно одна строка, возвращает путь к ней, например ".contacts.city".
 * По нему отмена понимает, что человек продолжает печатать в том же поле.
 */
export function findTextChange(before: unknown, after: unknown, path = ""): string | null {
  if (typeof before === "string" && typeof after === "string") return path;
  if (!isObject(before) || !isObject(after)) return null;
  const keys = Object.keys(after);
  if (keys.length !== Object.keys(before).length) return null;
  const [key, ...others] = keys.filter((name) => before[name] !== after[name]);
  if (key === undefined || others.length > 0) return null;
  return findTextChange(before[key], after[key], `${path}.${key}`);
}
