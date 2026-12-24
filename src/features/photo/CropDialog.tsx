import { useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Button, Dialog, showToast } from "@/shared/ui";
import { cropPhoto } from "./cropPhoto";
import { photoText } from "./messages";

interface CropDialogProps {
  source: string;
  onSave: (photo: string) => void;
  onClose: () => void;
}

export default function CropDialog({ source, onSave, onClose }: CropDialogProps) {
  const t = photoText();
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);

  async function save() {
    if (!area) return;
    try {
      onSave(await cropPhoto(source, area));
    } catch {
      showToast({ tone: "error", message: t.failed });
      onClose();
    }
  }

  return (
    <Dialog title={t.cropTitle} onClose={onClose}>
      <div className="relative h-72 overflow-hidden rounded-lg bg-frame">
        <Cropper
          image={source}
          crop={crop}
          zoom={zoom}
          aspect={1}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, pixels) => setArea(pixels)}
        />
      </div>
      <label className="mt-4 flex items-center gap-3">
        <span className="font-medium">{t.size}</span>
        <input
          type="range"
          min={1}
          max={3}
          step={0.05}
          value={zoom}
          className="flex-1 accent-primary"
          onChange={(event) => setZoom(Number(event.target.value))}
        />
      </label>
      <div className="mt-5 flex justify-end gap-2">
        <Button onClick={onClose}>{t.cancel}</Button>
        <Button variant="primary" disabled={!area} onClick={() => void save()}>
          {t.save}
        </Button>
      </div>
    </Dialog>
  );
}
