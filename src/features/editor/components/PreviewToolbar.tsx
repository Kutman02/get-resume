import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { fitToOnePage } from "@/features/preview";
import { Button, IconButton, showToast } from "@/shared/ui";
import { useEditor } from "../EditorContext";
import { editorText } from "../messages";

const ZOOM_STEPS = [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2];

interface PreviewToolbarProps {
  zoom: number;
  /** Лист подстроен под ширину панели. */
  isFitted: boolean;
  onZoom: (zoom: number | null) => void;
}

/** Над листом: сколько страниц, как уместить на одну и масштаб. */
export function PreviewToolbar({ zoom, isFitted, onZoom }: PreviewToolbarProps) {
  const t = editorText();
  const percent = Math.round(zoom * 100);
  const smaller = ZOOM_STEPS.findLast((step) => step < zoom - 0.02);
  const larger = ZOOM_STEPS.find((step) => step > zoom + 0.02);
  return (
    <div className="flex h-10 shrink-0 items-center gap-2 px-3 pointer-coarse:h-12">
      <PageCount />
      <div className="ml-auto flex items-center">
        <IconButton
          icon={Minus}
          label={t.zoomOut}
          disabled={smaller === undefined}
          onClick={() => onZoom(smaller ?? null)}
        />
        <button
          type="button"
          title={t.fitWidth}
          aria-label={t.zoom(percent)}
          disabled={isFitted}
          className="h-8 w-12 rounded-lg text-center text-[13px] tabular-nums enabled:hover:bg-panel pointer-coarse:h-11"
          onClick={() => onZoom(null)}
        >
          {percent}%
        </button>
        <IconButton
          icon={Plus}
          label={t.zoomIn}
          disabled={larger === undefined}
          onClick={() => onZoom(larger ?? null)}
        />
      </div>
    </div>
  );
}

function PageCount() {
  const t = editorText();
  const { resume, pages, update } = useEditor();
  const [isFitting, setIsFitting] = useState(false);
  if (pages === null) return null;

  async function fit() {
    setIsFitting(true);
    const previous = resume.design;
    const design = await fitToOnePage(resume);
    setIsFitting(false);
    if (!design) {
      showToast({ message: t.notFitted });
      return;
    }
    update((current) => ({ ...current, design }));
    showToast({
      message: t.fitted,
      action: {
        label: t.restore,
        onClick: () => update((current) => ({ ...current, design: previous })),
      },
    });
  }

  return (
    <div className="flex min-w-0 items-center gap-1 text-[13px]">
      <span className="whitespace-nowrap text-muted">{t.pages(pages)}</span>
      {pages > 1 && (
        <Button
          variant="quiet"
          className="min-w-0 px-2! text-[13px] hover:bg-panel!"
          disabled={isFitting}
          onClick={() => void fit()}
        >
          <span className="truncate">{t.fitToPage}</span>
        </Button>
      )}
    </div>
  );
}
