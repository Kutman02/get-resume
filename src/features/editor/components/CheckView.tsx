import { Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createVacancy, vacancyStore } from "@/entities/vacancy";
import { CheckPanel } from "@/features/review";
import { Button } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { editorText } from "../messages";

/** «Проверка»: советы по резюме и сравнение с вакансией. */
export function CheckView() {
  const t = editorText();
  const { resume, review, open, update } = useEditor();
  const navigate = useNavigate();

  function compareWithVacancy() {
    const vacancy = createVacancy({ resumeId: resume.id });
    vacancyStore.add(vacancy);
    navigate(`/vacancies/${vacancy.id}`);
  }

  return (
    <CheckPanel review={review} onOpen={open} onFix={update}>
      <div className="flex items-center gap-3 rounded-lg bg-field py-2.5 pr-2 pl-3">
        <Target size={20} className="shrink-0 text-primary" aria-hidden />
        <p className="flex-1 text-[13px] leading-[1.15rem]">{t.vacancyPrompt}</p>
        <Button onClick={compareWithVacancy}>{t.compare}</Button>
      </div>
    </CheckPanel>
  );
}
