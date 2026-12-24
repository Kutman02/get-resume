import { defineProfession } from "../../defineProfession";

export const qa = defineProfession({
  id: "qa",
  keywords: "тестиров, qa, автотест, quality assurance, тестирлөө",
  ru: {
    label: "Тестирование",
    positions: "Тестировщик, QA-инженер, QA Automation Engineer, Специалист по тестированию",
    skills: `Ручное тестирование, Тест-кейсы и чек-листы, Баг-репорты, Postman, SQL, Jira, TestRail,
      Тестирование API, Selenium, Playwright, Cypress, Python, Java, Charles, DevTools,
      Мобильное тестирование, Регрессионное тестирование`,
    duties: `
      Составление тест-кейсов и чек-листов
      Проверка новых версий и регресс
      Описание ошибок и контроль исправления
      Тестирование API
      Написание автотестов`,
    summary:
      "Тестирую веб и мобильные приложения более 2 лет. Нахожу ошибки до пользователей, понятно их описываю, владею SQL и Postman.",
    workplace: "IT-компания",
    speciality: "Информационные системы",
  },
  ky: {
    label: "Тестирлөө",
    positions: "Тестировщик, QA-инженер, QA Automation Engineer, Тестирлөө боюнча адис",
    skills: `Кол менен тестирлөө, Тест-кейстер жана чек-листтер, Баг-репорттор, Postman, SQL, Jira,
      TestRail, API тестирлөө, Selenium, Playwright, Cypress, Python, Java, Charles, DevTools,
      Мобилдик тестирлөө, Регрессиялык тестирлөө`,
    duties: `
      Тест-кейс жана чек-лист түзүү
      Жаңы версияларды жана регрессти текшерүү
      Каталарды сыпаттоо жана оңдолушун көзөмөлдөө
      API тестирлөө
      Автотест жазуу`,
    summary:
      "2 жылдан ашык веб жана мобилдик тиркемелерди тестирлейм. Каталарды колдонуучулардан мурун табам, түшүнүктүү сыпаттайм, SQL жана Postman колдоном.",
    workplace: "IT-компания",
    speciality: "Маалыматтык системалар",
  },
});
