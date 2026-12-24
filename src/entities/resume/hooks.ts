import { useSyncExternalStore } from "react";
import { resumeStore } from "./store";
import type { Resume } from "./types";

export const useResumes = (): Resume[] =>
  useSyncExternalStore(resumeStore.subscribe, resumeStore.getAll);

export const useResume = (id: string | undefined): Resume | undefined =>
  useResumes().find((resume) => resume.id === id);

export const useSaveStatus = () =>
  useSyncExternalStore(resumeStore.subscribe, resumeStore.getStatus);

/** Можно ли сейчас отменить или вернуть действие. */
export function useUndoState(id: string) {
  const canUndo = useSyncExternalStore(resumeStore.subscribe, () => resumeStore.canUndo(id));
  const canRedo = useSyncExternalStore(resumeStore.subscribe, () => resumeStore.canRedo(id));
  return { canUndo, canRedo };
}
