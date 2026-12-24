import type { Localized } from "@/shared/i18n";

/** Бледный пример на пустых местах листа. Язык тот же, что у резюме. */
interface ExampleTexts {
  fullName: string;
  position: string;
  city: string;
  job: string;
  school: string;
  entry: string;
  languages: { native: string; fluent: string };
}

export const EXAMPLE_TEXTS: Localized<ExampleTexts> = {
  ru: {
    fullName: "Имя Фамилия",
    position: "Желаемая должность",
    city: "Бишкек",
    job: "Должность",
    school: "Учебное заведение",
    entry: "Название",
    languages: { native: "Кыргызский", fluent: "Русский" },
  },
  ky: {
    fullName: "Аты-жөнүңүз",
    position: "Каалаган кызматыңыз",
    city: "Бишкек",
    job: "Кызматыңыз",
    school: "Окуу жайы",
    entry: "Аталышы",
    languages: { native: "Кыргызча", fluent: "Орусча" },
  },
};

export const EXAMPLE_REACH = { phone: "+996 555 123 456", email: "name@mail.com" };
