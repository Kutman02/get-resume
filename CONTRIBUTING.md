# Как помочь проекту

Можно исправить перевод, добавить профессию, шаблон или функцию. Для профессии и текстов знать
программирование не нужно.

## Запуск

Нужен [Node.js](https://nodejs.org/) 22.12 или новее из ветки 22, либо 24.

```bash
git clone https://github.com/Kutman02/get-resume.git
cd get-resume
npm install
npm run dev
```

| Команда | Что делает |
| --- | --- |
| `npm run dev` | Запуск для разработки, изменения видны сразу |
| `npm run typecheck` | Проверка типов и забытых переводов |
| `npm run lint` | Проверка стиля |
| `npm test` | Тесты |
| `npm run build` | Готовый сайт в `dist/` |
| `npm run preview` | Просмотр готового сайта. Только здесь работает режим без интернета |

## Где что менять

| Задача | Где | Подробнее |
| --- | --- | --- |
| Исправить текст или перевод на экране | `messages.ts` в папке этого экрана | [suggestions.md](docs/suggestions.md#тексты-экрана) |
| Добавить профессию или навыки | `src/features/suggestions/professions/<отрасль>/` | [suggestions.md](docs/suggestions.md#как-добавить-профессию) |
| Добавить правило проверки | `src/features/review/rules/` | [review-and-vacancies.md](docs/review-and-vacancies.md#как-добавить-правило) |
| Изменить фразы письма | `src/features/vacancies/letter/phrases.ts` | [review-and-vacancies.md](docs/review-and-vacancies.md) |
| Изменить вопросы к собеседованию | `src/features/vacancies/interview/messages.ts` | [review-and-vacancies.md](docs/review-and-vacancies.md) |
| Добавить поле в резюме | `src/entities/resume/schema.ts` | [data.md](docs/data.md#как-добавить-поле) |
| Добавить шаблон | `src/document/templates/` | [sheet.md](docs/sheet.md#как-добавить-шаблон) |
| Цвета и шрифты листа | `src/document/theme.ts`, `src/document/fonts.ts` | [sheet.md](docs/sheet.md#цвета-шрифты-размер) |
| Заголовки на листе | `src/document/labels.ts` | [sheet.md](docs/sheet.md#языки-листа) |
| Цвета интерфейса | `src/app/styles/index.css` | [architecture.md](docs/architecture.md#интерфейс) |
| Название продукта | `src/shared/config/brand.ts`, `index.html`, `vite.config.ts` | |

## Правила кода

- **Любой текст сразу на двух языках**, кыргызском и русском. Тексты лежат в `messages.ts`, а не в
  компонентах.
- **Импорты только сверху вниз:** `pages → features → document → entities → shared`. Из чужой папки
  берём через её `index.ts`.
- **Один файл отвечает за одно.** Новая функция получает свою папку в `features/`.
- **Без сервера.** Данные человека не покидают устройство.
- **Подходит любой профессии.** Не добавляйте выбор из закрытого списка направлений.
- **Комментарий объясняет, почему**, а не пересказывает код. Пишем по-русски.
- **Тест лежит рядом с кодом:** `findProfession.ts` и `findProfession.test.ts`. Название теста читается
  как предложение: «отменяет набранное подряд одним шагом».
- **Тяжёлые модули** (PDF, Word, обрезка фото) подключаем через `import()` по нажатию.

## Перед отправкой

1. Запустите `npm run lint`, `npm test` и `npm run build`. Сборка заодно проверяет типы.
2. Посмотрите изменение на обоих языках, на компьютере и на узком экране.
3. Меняли лист? Скачайте PDF и сравните с экраном, в том числе на двух страницах.
4. Изменилось поведение? Поправьте документ в `docs/`.
5. Напишите в коммите, что изменилось для человека: «Добавить профессию флориста».

Дальше создайте pull request. Нашли ошибку, но не можете исправить? Создайте
[issue](https://github.com/Kutman02/get-resume/issues): что делали, что ожидали, что получилось.

## Скриншоты

Лежат в `docs/images/ru` и `docs/images/ky`. Если экран заметно изменился, переснимите его:
окно 1280 px, для телефона 390 px. Людей, телефоны и компании берите только вымышленные, почту на
`example.com`.
