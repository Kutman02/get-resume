import { Camera } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { photoText } from "./messages";

const CropDialog = lazy(() => import("./CropDialog"));

interface PhotoPickerProps {
  photo: string | null;
  onChange: (photo: string | null) => void;
}

/** Выбор, обрезка и удаление фото. Файл не покидает устройство. */
export function PhotoPicker({ photo, onChange }: PhotoPickerProps) {
  const t = photoText();
  const inputRef = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState<string | null>(null);

  useEffect(() => {
    if (source) return () => URL.revokeObjectURL(source);
  }, [source]);

  return (
    <div className="w-24 shrink-0">
      <button
        type="button"
        aria-label={photo ? t.replace : t.add}
        title={photo ? t.replace : t.hint}
        className="flex size-24 flex-col items-center justify-center gap-1 overflow-hidden rounded-lg border border-line bg-field text-[13px] text-muted transition-colors hover:border-primary hover:text-primary"
        onClick={() => inputRef.current?.click()}
      >
        {photo ? (
          <img src={photo} alt={t.yourPhoto} className="size-full object-cover" />
        ) : (
          <>
            <Camera size={22} aria-hidden />
            {t.photo}
          </>
        )}
      </button>
      {photo && (
        <button
          type="button"
          className="mt-1 w-full rounded-md text-center text-[13px] text-danger hover:bg-danger/10 pointer-coarse:py-2"
          onClick={() => onChange(null)}
        >
          {t.remove}
        </button>
      )}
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
