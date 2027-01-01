import { useState } from "react";
import MaskedPlant from "./MaskedPlant";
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
  const artwork = image.parentElement!;
  artwork.style.setProperty("--top-space", `${100 * top / width}%`);
  artwork.style.setProperty("--bottom-space", `${100 * (height - bottom) / width}%`);
  artwork.parentElement!.style.setProperty("--ratio", String(width / (bottom - top)));
}

export type PlantTag = "project" | "writing";

export type ProjectPlantProps = {
  tag: PlantTag | readonly PlantTag[];
  name: string;
  description: string;
  siteUrl: string;
  writingUrl?: string;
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
  tag,
  activeTag,
  name,
  description,
  siteUrl,
  writingUrl,
  imageFile,
  betweenNeighbors,
  imageWidth,
  imageHeight,
  labelOffsetX = 0,
  labelOffsetY = 0,
}: ProjectPlantProps & { activeTag?: PlantTag }) {
  const showWriting = activeTag === "writing" || !tag.includes("project");
  const site = siteUrl === "#" ? undefined : siteUrl;
  const href = showWriting ? writingUrl ?? site : site ?? writingUrl;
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
      <div className={styles.project}>
        <div className={styles.artwork} style={{ width: width === undefined ? undefined : "100%" }}>
          <MaskedPlant
            imageFile={imageFile}
            name={name}
            siteUrl={site}
            writingUrl={writingUrl}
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
          <a className={styles.name} href={href}>{name}</a>
          <span className={styles.description}>{description}</span>
        </span>
      </div>
    </div>
  );
}
