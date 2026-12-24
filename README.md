# Get Resume from KutSoft

Конструктор резюме для любой профессии. Человек пишет, кем хочет работать, заполняет разделы,
сразу видит готовый лист и скачивает PDF.

Сервера нет: приложение целиком работает в браузере, резюме хранятся в `localStorage`.
После первого открытия работает без интернета и устанавливается на телефон или компьютер.

- Сайт: [gene-resume.vercel.app](https://gene-resume.vercel.app/)
- Код: [github.com/Kutman02/geneResume](https://github.com/Kutman02/geneResume)

## Запуск

```bash
git clone https://github.com/Kutman02/geneResume.git
cd geneResume
npm install
npm run dev        # разработка
npm run typecheck  # проверка типов
npm run lint       # проверка стиля
npm run build      # сборка в dist/
npm run preview    # просмотр готовой сборки
```

Папку `dist/` можно выложить на любой статический хостинг, в том числе в подпапку.
Настраивать перенаправления не нужно.

## Как устроен код

```
src/
  app/          запуск: маршруты, перехват ошибок, цвета и шрифты интерфейса
  pages/        экраны по адресам, только сборка из features
  features/     действия пользователя, по папке на каждое
    start/        «Кем вы хотите работать?»
    library/      список «Мои резюме»
    editor/       редактор: разделы, формы, живой лист
    design/       шаблон, цвет, шрифт, порядок разделов
    preview/      лист на экране, разбивка на страницы, серый пример
    export/       скачивание PDF
    backup/       копия всех резюме в файл и обратно
    photo/        выбор и обрезка фото
    suggestions/  подсказки по профессиям
  document/     как резюме выглядит на листе: шаблоны, темы, отрисовка на экран и в PDF
  entities/     данные резюме: схема, хранение, перенос из старой версии
  shared/       общее без знаний о резюме: кнопки, поля, мелкие функции
```

Импорты идут только сверху вниз: `pages → features → document → entities → shared`.
Из чужой папки импортируем через её `index.ts`, а не внутренние файлы.

## Где что менять

| Задача | Файл |
| --- | --- |
| Название продукта | `src/shared/config/brand.ts`, `index.html`, `vite.config.ts` |
| Добавить профессию или навыки | `src/features/suggestions/professions/` |
| Добавить поле в резюме | `src/entities/resume/schema.ts`, форма в `features/editor/sections/`, вывод в `document/model.ts` |
| Новый шаблон | файл в `src/document/templates/`, id в `schema.ts`, строка в `templates/index.ts` |
| Цвета и шрифты листа | `src/document/theme.ts`, `src/document/fonts.ts` |
| Цвета интерфейса | `src/app/styles/index.css` |
| Заголовки на листе (ru, ky, en) | `src/document/labels.ts` |

## Что важно знать

- **Шаблон пишется один раз.** Он собран из `Box`, `Text`, `Photo` (`document/primitives.tsx`),
  которые рисуются и на экране (`renderers/dom.tsx`), и в PDF (`renderers/pdf.tsx`).
  Поэтому в шаблонах нельзя использовать обычные теги и CSS-классы.
- **Страницы в PDF совпадают с экраном.** Переносы строк перед сборкой PDF берутся
  у браузера (`renderers/lineBreaks.tsx`), границы страниц считает `preview/paginate.ts`.
- **Сохранение автоматическое.** Любое изменение проходит через `resumeStore`
  (`entities/resume/store.ts`). К `localStorage` обращаются только `storage.ts` и `legacy.ts`.
- **Шрифт листа** должен быть в формате TTF и содержать буквы Ң, Ө, Ү.

## Участие

Нашли, что улучшить? Создавайте issue или pull request. Перед отправкой запустите
`npm run lint` и `npm run build`.

## Лицензия

MIT: можно свободно использовать, менять и распространять.
