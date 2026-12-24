import { Navigate, useParams } from "react-router-dom";
import { getSectionIds, useResume, type SectionId } from "@/entities/resume";
import { Editor, type EditorView } from "@/features/editor";

/** Адрес: /resume/<id>/<раздел>. Неизвестный раздел открывает контакты. */
export function EditorPage() {
  const { id, view = "" } = useParams();
  const resume = useResume(id);
  if (!resume) return <Navigate to="/" replace />;

  const isKnown = view === "design" || getSectionIds(resume).includes(view as SectionId);
  return <Editor key={resume.id} resume={resume} view={isKnown ? (view as EditorView) : "contacts"} />;
}
