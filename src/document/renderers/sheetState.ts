import { createContext, use } from "react";

/** Состояние листа на экране. Самим шаблонам и PDF оно неизвестно. */
interface SheetState {
  /** Раздел, открытый в редакторе: на листе он выделен маркером. */
  activeSection?: string;
  /** Поля и разделы, в которых показан серый пример. */
  examples: ReadonlySet<string>;
}

const SheetStateContext = createContext<SheetState>({ examples: new Set() });
export const SheetStateProvider = SheetStateContext.Provider;
export const useSheetState = (): SheetState => use(SheetStateContext);
