import { defineProfession } from "../../defineProfession";

export const backend = defineProfession({
  id: "backend",
  keywords: `backend, back-end, бэкенд, python, java, php, golang, go-разработ, c#, .net, node,
    ruby, django, программалоочу`,
  broadKeywords: "программист, разработчик, developer, software, иштеп чыгуучу",
  ru: {
    label: "Backend",
    positions: `Backend-разработчик, Python-разработчик, Java-разработчик, PHP-разработчик,
      .NET-разработчик, Go-разработчик, Программист`,
    skills: `Node.js, NestJS, Python, Django, FastAPI, Java, Spring Boot, C#, .NET, Go, PHP,
      Laravel, PostgreSQL, MySQL, MongoDB, Redis, Docker, Kubernetes, RabbitMQ, Kafka, REST API,
      GraphQL, gRPC, Git, CI/CD, AWS, Микросервисы, Модульные тесты`,
    duties: `
      Проектирование и разработка API
      Проектирование баз данных и ускорение запросов
      Интеграция с внешними сервисами
      Написание автоматических тестов
      Развёртывание и поддержка сервисов
      Проверка кода коллег`,
    summary:
      "Разрабатываю серверную часть приложений более 3 лет. Проектирую API и базы данных, пишу тесты, умею находить причину проблем под нагрузкой.",
    workplace: "IT-компания",
    speciality: "Программная инженерия",
  },
  ky: {
    label: "Backend",
    positions: `Backend-иштеп чыгуучу, Python-иштеп чыгуучу, Java-иштеп чыгуучу, PHP-иштеп чыгуучу,
      .NET-иштеп чыгуучу, Go-иштеп чыгуучу, Программист`,
    skills: `Node.js, NestJS, Python, Django, FastAPI, Java, Spring Boot, C#, .NET, Go, PHP,
      Laravel, PostgreSQL, MySQL, MongoDB, Redis, Docker, Kubernetes, RabbitMQ, Kafka, REST API,
      GraphQL, gRPC, Git, CI/CD, AWS, Микросервистер, Модулдук тесттер`,
    duties: `
      API долбоорлоо жана иштеп чыгуу
      Маалымат базаларын долбоорлоо жана суроо-талаптарды тездетүү
      Тышкы сервистер менен интеграциялоо
      Автоматтык тесттерди жазуу
      Сервистерди жайылтуу жана колдоо
      Кесиптештердин кодун текшерүү`,
    summary:
      "Тиркемелердин сервердик бөлүгүн 3 жылдан ашык иштеп чыгам. API жана маалымат базаларын долбоорлойм, тест жазам, жүктөм учурундагы көйгөйдүн себебин таба алам.",
    workplace: "IT-компания",
    speciality: "Программалык инженерия",
  },
});
