import { ArrowLeft, Redo2, Undo2 } from "lucide-react";
import { Link } from "react-router-dom";
import { getResumeTitle, resumeStore, useSaveStatus, useUndoState } from "@/entities/resume";
import { ExportButton } from "@/features/export";
import { AppBar, IconButton } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { editorText } from "../messages";

export function EditorBar() {
  const t = editorText();
  const { resume, open } = useEditor();
  const { canUndo, canRedo } = useUndoState(resume.id);
  return (
    <AppBar>
      <Link
        to="/"
        aria-label={t.toList}
        title={t.toList}
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg hover:bg-frame-raised pointer-coarse:size-11"
      >
        <ArrowLeft size={18} aria-hidden />
      </Link>
      <TitleField />
      <SaveNote />
      <IconButton
        icon={Undo2}
        tone="onFrame"
        label={t.undo}
        disabled={!canUndo}
        onClick={() => resumeStore.undo(resume.id)}
      />
      <IconButton
        icon={Redo2}
        tone="onFrame"
        label={t.redo}
        className="mr-1 max-sm:hidden"
        disabled={!canRedo}
        onClick={() => resumeStore.redo(resume.id)}
      />
      <ExportButton
        resume={resume}
        variant="marker"
        placement="down"
        isCompact
        onFillContacts={() => open("contacts")}
      />
    </AppBar>
  );
}

/** Название правится прямо здесь. Пока оно пустое, показываем должность. */
function TitleField() {
  const t = editorText();
  const { resume, update } = useEditor();
  return (
    <input
      aria-label={t.resumeName}
      title={t.resumeNameHint}
      autoComplete="off"
      className="field-sizing-content h-8 min-w-24 truncate rounded-lg bg-transparent px-2 text-base font-medium transition-colors placeholder:text-white hover:bg-frame-raised focus:bg-frame-raised max-sm:flex-1 sm:max-w-80 md:text-sm pointer-coarse:h-11"
      placeholder={getResumeTitle({ ...resume, name: "" })}
      value={resume.name}
      onChange={(event) => update((current) => ({ ...current, name: event.target.value }))}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur();
      }}
    />
  );
}

function SaveNote() {
  const t = editorText();
  const status = useSaveStatus();
  if (status === "failed") {
    return (
      <p role="alert" className="mr-auto min-w-0 truncate text-[13px] font-medium text-marker">
        {t.notSaved}
      </p>
    );
  }
  return (
    <p className="mr-auto min-w-0 truncate pl-1 text-[13px] text-frame-text max-sm:hidden">
      {status === "saving" ? t.saving : t.saved}
    </p>
  );
}
