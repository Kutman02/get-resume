import { defineMessages } from "@/shared/i18n";
import { plural } from "@/shared/lib/plural";

export const backupText = defineMessages({
  ru: {
    load: "Загрузить копию",
    resumes: (count: number) => `${count} резюме`,
    vacancies: (count: number) => plural(count, "вакансия", "вакансии", "вакансий"),
    loaded: (list: string) => `Загружено: ${list}`,
    nothingNew: "Всё из этого файла уже здесь",
    wrongFile: "Файл не подходит. Выберите копию, сохранённую в Get Resume (.json).",
    fromBackup: (title: string) => `${title} (из копии)`,
  },
  ky: {
    load: "Көчүрмөнү жүктөө",
    resumes: (count) => `${count} резюме`,
    vacancies: (count) => `${count} вакансия`,
    loaded: (list) => `Жүктөлдү: ${list}`,
    nothingNew: "Бул файлдагынын баары мында бар",
    wrongFile: "Файл туура келбейт. Get Resume тиркемесинде сакталган көчүрмөнү (.json) тандаңыз.",
    fromBackup: (title) => `${title} (көчүрмөдөн)`,
  },
});
