import { defineMessages } from "@/shared/i18n";
import { plural } from "@/shared/lib/plural";

/** Рамка редактора: полоса, вкладки, лист. Тексты самих форм: sections/messages.ts. */
export const editorText = defineMessages({
  ru: {
    toList: "К списку резюме",
    undo: "Отменить (Ctrl+Z)",
    redo: "Вернуть (Ctrl+Shift+Z)",
    restore: "Вернуть",
    resumeName: "Название резюме",
    resumeNameHint: "Название видите только вы",
    saving: "Сохраняем…",
    saved: "Сохранено",
    notSaved: "Не сохранено: память браузера заполнена",
    savesItself: "Резюме сохраняется само",

    sections: "Разделы резюме",
    addSection: "Добавить раздел",
    design: "Оформление",
    check: "Проверка",
    filled: "заполнено",
    back: "Назад",
    next: (title: string) => `Далее: ${title}`,

    mode: "Режим",
    tabs: { fill: "Заполнить", design: "Оформить", check: "Проверить", preview: "Посмотреть" },

    addSectionTitle: "Какой раздел добавить?",
    ownSectionName: "Или своё название",
    add: "Добавить",

    vacancyPrompt: "Есть вакансия на примете? Проверьте, чего в резюме не хватает именно для неё.",
    compare: "Сравнить",

    preview: "Как выглядит резюме",
    exampleNote: "Бледный текст это пример. В файл он не попадёт.",
    hideExample: "Скрыть",
    zoomIn: "Увеличить лист",
    zoomOut: "Уменьшить лист",
    fitWidth: "По ширине окна",
    zoom: (percent: number) => `Масштаб ${percent}%. Вернуть по ширине окна`,
    pages: (count: number) => plural(count, "страница", "страницы", "страниц"),
    fitToPage: "Уместить на одну",
    fitted: "Готово: текст стал мельче и помещается на одну страницу",
    notFitted:
      "На одну страницу не помещается. Сократите старые места работы или выберите шаблон «Плотный».",

    newItem: "Новая запись",
    removeItem: (title: string) => `Удалить: ${title}`,
  },
  ky: {
    toList: "Резюмелердин тизмесине",
    undo: "Жокко чыгаруу (Ctrl+Z)",
    redo: "Кайтаруу (Ctrl+Shift+Z)",
    restore: "Кайтаруу",
    resumeName: "Резюменин аталышы",
    resumeNameHint: "Аталышын сиз гана көрөсүз",
    saving: "Сакталууда…",
    saved: "Сакталды",
    notSaved: "Сакталган жок: браузердин эси толду",
    savesItself: "Резюме өзү эле сакталат",

    sections: "Резюменин бөлүмдөрү",
    addSection: "Бөлүм кошуу",
    design: "Жасалгалоо",
    check: "Текшерүү",
    filled: "толтурулган",
    back: "Артка",
    next: (title) => `Кийинки: ${title}`,

    mode: "Режим",
    tabs: { fill: "Толтуруу", design: "Жасалгалоо", check: "Текшерүү", preview: "Көрүү" },

    addSectionTitle: "Кайсы бөлүмдү кошосуз?",
    ownSectionName: "Же өз аталышыңыз",
    add: "Кошуу",

    vacancyPrompt: "Көз салып жүргөн вакансияңыз барбы? Ал үчүн резюмеде эмне жетишпей турганын текшериңиз.",
    compare: "Салыштыруу",

    preview: "Резюме кандай көрүнөт",
    exampleNote: "Бозомук текст үлгү гана. Ал файлга кирбейт.",
    hideExample: "Жашыруу",
    zoomIn: "Баракты чоңойтуу",
    zoomOut: "Баракты кичирейтүү",
    fitWidth: "Терезенин туурасына",
    zoom: (percent) => `Масштаб ${percent}%. Терезенин туурасына кайтаруу`,
    pages: (count) => `${count} барак`,
    fitToPage: "Бир баракка батыруу",
    fitted: "Даяр: текст майдаланып, бир баракка батты",
    notFitted: "Бир баракка батпайт. Эски иш орундарын кыскартыңыз же «Тыгыз» шаблонун тандаңыз.",

    newItem: "Жаңы жазуу",
    removeItem: (title) => `Өчүрүү: ${title}`,
  },
});
