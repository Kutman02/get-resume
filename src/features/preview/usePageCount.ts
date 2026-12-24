import { useEffect, useState } from "react";
import type { Resume } from "@/entities/resume";
import { countPages } from "./pages";

const DELAY_MS = 300;

/** Число страниц готового файла. Пересчитывается, когда человек перестал печатать. */
export function usePageCount(resume: Resume): number | null {
  const [pages, setPages] = useState<number | null>(null);

  useEffect(() => {
    let isStale = false;
    const timer = window.setTimeout(() => {
      void countPages(resume).then((count) => {
        if (!isStale) setPages(count);
      });
    }, DELAY_MS);
    return () => {
      isStale = true;
      window.clearTimeout(timer);
    };
  }, [resume]);

  return pages;
}
