import { reviewText } from "../messages";
import type { Rule } from "../types";

const EMAIL_PATTERN = /^\S+@\S+\.\S{2,}$/;
const section = "contacts";

export const contactRules: Rule[] = [
  {
    id: "name",
    severity: "must",
    kind: "content",
    points: 10,
    check: ({ resume }) =>
      resume.contacts.fullName.trim()
        ? null
        : { section, ...reviewText().noName },
  },
  {
    id: "position",
    severity: "must",
    kind: "content",
    points: 10,
    check: ({ resume }) =>
      resume.contacts.position.trim()
        ? null
        : { section, ...reviewText().noPosition },
  },
  {
    id: "reach",
    severity: "must",
    kind: "content",
    points: 10,
    check: ({ resume: { contacts } }) =>
      contacts.phone.trim() || contacts.email.trim()
        ? null
        : { section, ...reviewText().noReach },
  },
  {
    id: "email",
    severity: "must",
    kind: "mistake",
    points: 10,
    check: ({ resume: { contacts } }) => {
      const email = contacts.email.trim();
      if (!email) return "skip";
      const { title, advice } = reviewText().wrongEmail;
      return EMAIL_PATTERN.test(email) ? null : { section, title, advice: advice(email) };
    },
  },
  {
    id: "city",
    severity: "should",
    kind: "content",
    points: 5,
    check: ({ resume }) =>
      resume.contacts.city.trim()
        ? null
        : { section, ...reviewText().noCity },
  },
];
