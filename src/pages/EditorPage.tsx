import { Navigate, useParams } from "react-router-dom";
import { getSectionIds, useResume } from "@/entities/resume";
import { Editor, isTool, type EditorView } from "@/features/editor";
import { getLanguage } from "@/shared/i18n";

/** Адрес: /resume/<id>/<раздел>. Неизвестный раздел открывает контакты. */
export function EditorPage() {
  const params = useParams();
  const { id } = params;
  const view = params.view as EditorView;
  const resume = useResume(id);
  if (!resume) return <Navigate to="/" replace />;

  const isKnown = isTool(view) || getSectionIds(resume).includes(view);
  return (
    <Editor
      // Язык в ключе: его могли сменить в другой вкладке, а советы проверки уже посчитаны.
      key={`${resume.id}-${getLanguage()}`}
      resume={resume}
      view={isKnown ? view : "contacts"}
    />
  );
}
