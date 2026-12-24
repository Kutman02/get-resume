import type { Resume } from "./types";

/** Добавляет навыки. Принимает и один навык, и список через запятую, вставленный из другого резюме. */
export function addSkills(resume: Resume, text: string): Resume {
  const known = new Set(resume.skills.map((skill) => skill.toLowerCase()));
  const added: string[] = [];
  for (const part of text.split(/[,;\n]/)) {
    const skill = part.trim();
    if (!skill || known.has(skill.toLowerCase())) continue;
    known.add(skill.toLowerCase());
    added.push(skill);
  }
  return added.length > 0 ? { ...resume, skills: [...resume.skills, ...added] } : resume;
}
