import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createCollection } from "./collection";

interface Note {
  id: string;
  updatedAt: string;
  text: string;
  tags: string[];
}

const createNotes = () =>
  createCollection<Note>({ prefix: "note:", parse: (raw) => raw as Note | null });
const note: Note = { id: "a", updatedAt: "2026-01-01T00:00:00.000Z", text: "", tags: [] };
const type = (text: string) => (current: Note) => ({ ...current, text });

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime("2026-06-01");
  localStorage.clear();
});
afterEach(() => vi.useRealTimers());

it("сохраняет запись и читает её после перезагрузки", () => {
  createNotes().add(note);
  vi.advanceTimersByTime(300);
  expect(createNotes().getAll()).toHaveLength(1);
});

it("отменяет набранное подряд одним шагом и умеет вернуть", () => {
  const notes = createNotes();
  notes.add(note);
  for (const text of ["П", "По", "Пов"]) notes.update("a", type(text));
  expect(notes.canUndo("a")).toBe(true);
  notes.undo("a");
  expect(notes.getAll()[0]?.text).toBe("");
  notes.redo("a");
  expect(notes.getAll()[0]?.text).toBe("Пов");
});

it("не склеивает набор текста с другим действием", () => {
  const notes = createNotes();
  notes.add(note);
  notes.update("a", type("Повар"));
  notes.update("a", (current) => ({ ...current, tags: ["суп"] }));
  notes.undo("a");
  expect(notes.getAll()[0]).toMatchObject({ text: "Повар", tags: [] });
});

it("не запоминает служебные изменения", () => {
  const notes = createNotes();
  notes.add(note);
  notes.update("a", type("x"), { undoable: false });
  expect(notes.canUndo("a")).toBe(false);
});
