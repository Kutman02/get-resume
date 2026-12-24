import { Camera } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Button } from "@/shared/ui";

const CropDialog = lazy(() => import("./CropDialog"));

interface PhotoPickerProps {
  photo: string | null;
  onChange: (photo: string | null) => void;
}

/** Выбор, обрезка и удаление фото. Файл не покидает устройство. */
export function PhotoPicker({ photo, onChange }: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState<string | null>(null);

  useEffect(() => {
    if (source) return () => URL.revokeObjectURL(source);
  }, [source]);

  const choose = () => inputRef.current?.click();

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        aria-label={photo ? "Заменить фото" : "Добавить фото"}
        className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-field text-muted transition-colors hover:border-primary hover:text-primary"
        onClick={choose}
      >
        {photo ? (
          <img src={photo} alt="Ваше фото" className="size-full object-cover" />
        ) : (
          <Camera size={24} aria-hidden />
        )}
      </button>
      <div>
        <div className="flex flex-wrap gap-1.5">
          <Button onClick={choose}>{photo ? "Заменить" : "Добавить фото"}</Button>
          {photo && (
            <Button variant="danger" onClick={() => onChange(null)}>
              Убрать
            </Button>
          )}
        </div>
        <p className="mt-1.5 text-[13px] text-muted">По желанию. Лицо крупно, спокойный фон.</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) setSource(URL.createObjectURL(file));
        }}
      />
      {source && (
        <Suspense>
          <CropDialog
            source={source}
            onClose={() => setSource(null)}
            onSave={(next) => {
              onChange(next);
              setSource(null);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
