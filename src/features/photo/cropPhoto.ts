import type { Area } from "react-easy-crop";

/** Для печати на листе этого хватает, а в памяти браузера фото занимает около 40 КБ. */
const PHOTO_SIZE = 480;

/** Вырезает выбранный квадрат и уменьшает его. */
export async function cropPhoto(source: string, area: Area): Promise<string> {
  const image = new Image();
  image.src = source;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = PHOTO_SIZE;
  canvas.height = PHOTO_SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Браузер не смог обработать фото");

  // JPEG не умеет прозрачность: без белой подложки PNG получил бы чёрный фон.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
  context.imageSmoothingQuality = "high";
  context.drawImage(
    image,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    PHOTO_SIZE,
    PHOTO_SIZE,
  );
  return canvas.toDataURL("image/jpeg", 0.88);
}
