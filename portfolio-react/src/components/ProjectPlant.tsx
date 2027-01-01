import { useState } from "react";
import styles from "./css/ProjectPlant.module.css";

// Measure once at load so transparent borders don't affect image or label spacing.
function fitArtwork(image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  const scale = 400 / Math.max(image.naturalWidth, image.naturalHeight);
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const { width, height } = canvas;
  const context = canvas.getContext("2d")!;
  context.drawImage(image, 0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height).data;
  let top = height;
  let bottom = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] < 10) continue;
      top = Math.min(top, y);
      bottom = y + 1;
      break;
    }
  }
  if (bottom === 0) return;
  image.style.setProperty("--top-space", `${100 * top / width}%`);
  image.style.setProperty("--bottom-space", `${100 * (height - bottom) / width}%`);
  image.parentElement!.style.setProperty("--ratio", String(width / (bottom - top)));
}

type ProjectPlantProps = {
  name: string;
  description: string;
  siteUrl: string;
  imageFile: string;
  betweenNeighbors?: boolean;
  /** Image bounds in CSS pixels. Supply either or both to fit without stretching. */
  imageWidth?: number;
  imageHeight?: number;
  /** Label offsets in pixels. Positive values move right and down. */
  labelOffsetX?: number;
  labelOffsetY?: number;
};

export default function ProjectPlant({
  name,
  description,
  siteUrl,
  imageFile,
  betweenNeighbors,
  imageWidth,
  imageHeight,
  labelOffsetX = 0,
  labelOffsetY = 0,
}: ProjectPlantProps) {
  const [aspectRatio, setAspectRatio] = useState<number>();
  const width = imageHeight !== undefined && aspectRatio
    ? Math.min(imageWidth ?? Infinity, imageHeight * aspectRatio)
    : imageWidth;

  return (
    <div
      className={styles.plant}
      data-between-neighbors={betweenNeighbors || undefined}
      style={{ width: width === undefined ? undefined : `calc(${width}px * var(--plant-scale, 1))` }}
    >
      <a className={styles.project} href={siteUrl}>
        <div className={styles.artwork} style={{ width: width === undefined ? undefined : "100%" }}>
          <img
            src={`${import.meta.env.BASE_URL}plant-images/${imageFile}`}
            alt=""
            onLoad={({ currentTarget: image }) => {
              setAspectRatio(image.naturalWidth / image.naturalHeight);
              fitArtwork(image);
            }}
          />
        </div>
        <span
          data-reserve
          className={styles.label}
          style={{
            left: `clamp(calc(-1 * var(--label-room)), ${labelOffsetX}px, var(--label-room))`,
            marginTop: labelOffsetY,
          }}
        >
          <span className={styles.name}>{name}</span>
          <span className={styles.description}>{description}</span>
        </span>
      </a>
    </div>
  );
}
