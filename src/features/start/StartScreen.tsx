import { useDeferredValue, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { createResume, resumeStore } from "@/entities/resume";
import { LoadBackupButton } from "@/features/backup";
import { Sheet } from "@/features/preview";
import { Button, controlClass } from "@/shared/ui";

const POPULAR_POSITIONS = [
  "Продавец",
  "Повар",
  "Водитель",
  "Бухгалтер",
  "Медсестра",
  "Учитель",
  "Швея",
  "Сварщик",
  "Администратор",
  "Программист",
];

/** Один вопрос вместо выбора направления: лист справа сразу подстраивается под ответ. */
export function StartScreen() {
  const navigate = useNavigate();
  const [position, setPosition] = useState("");
  const shownPosition = useDeferredValue(position);
  const sample = useMemo(() => createResume(shownPosition), [shownPosition]);

  function start(event: FormEvent) {
    event.preventDefault();
    const resume = createResume(position);
    resumeStore.add(resume);
    navigate(`/resume/${resume.id}/contacts`);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
      <div className="bg-panel px-5 py-8 sm:px-10 lg:flex lg:w-[31rem] lg:shrink-0 lg:flex-col lg:justify-center lg:overflow-y-auto">
        <form onSubmit={start}>
          <h1 className="text-[1.75rem] leading-9 font-semibold text-balance">
            <label htmlFor="position">Кем вы хотите работать?</label>
          </h1>
          <p className="mt-2 mb-5 text-muted">
            Подойдёт любая профессия. Под неё появятся подсказки и пример на листе.
          </p>
          <input
            id="position"
            type="text"
            autoFocus
            autoComplete="organization-title"
            placeholder="Например, повар"
            className={`${controlClass} h-12 text-lg! md:text-lg!`}
            value={position}
            onChange={(event) => setPosition(event.target.value)}
          />
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {POPULAR_POSITIONS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  aria-pressed={item === position}
                  className="rounded-md bg-field px-2.5 py-1 transition-colors hover:bg-line aria-pressed:bg-marker pointer-coarse:py-2"
                  onClick={() => setPosition(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
          <Button type="submit" variant="primary" className="mt-6 h-12! w-full text-base">
            Создать резюме
          </Button>
        </form>
        <div className="mt-8 border-t border-line pt-5">
          <p className="mb-3 text-muted">
            Регистрация не нужна. Всё, что вы напишете, хранится только в этом браузере.
          </p>
          <LoadBackupButton />
        </div>
      </div>

      <div className="flex-1 px-5 py-8 sm:px-10 lg:overflow-y-auto">
        <div className="mx-auto max-w-2xl" aria-hidden>
          <Sheet resume={sample} showExamples activeSection="contacts" />
        </div>
      </div>
    </div>
  );
}
