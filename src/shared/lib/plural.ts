const rules = new Intl.PluralRules("ru");

/** plural(5, "год", "года", "лет") → "5 лет" */
export function plural(count: number, one: string, few: string, many: string): string {
  const form = rules.select(count);
  return `${count} ${form === "one" ? one : form === "few" ? few : many}`;
}
