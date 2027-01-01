import { useState } from "react";
import type { ProjectPlantProps, PlantTag } from "../types";
import SpecimenCard from "./SpecimenCard";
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
  artwork.closest<HTMLElement>('[data-plant-artwork]')!.style.setProperty("--ratio", String(width / (bottom - top)));
}

export default function ProjectPlant({
  tag,
  activeTag,
  name,
  description,
  longDescription,
  siteUrl,
  writingUrl,
  imageFile,
  screenshot,
  videoCropY,
  videoScale,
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
        <div data-plant-artwork className={styles.artwork} style={{ width: width === undefined ? undefined : "100%" }}>
          <SpecimenCard
            name={name}
            description={description}
            longDescription={longDescription}
            siteUrl={siteUrl}
            writingUrl={writingUrl}
            screenshot={screenshot}
            videoCropY={videoCropY}
            videoScale={videoScale}
          >
            <img
              data-artwork
              src={`${import.meta.env.BASE_URL}plant-images/${imageFile}`}
              alt=""
              onLoad={({ currentTarget: image }) => {
                setAspectRatio(image.naturalWidth / image.naturalHeight);
                fitArtwork(image);
              }}
            />
          </SpecimenCard>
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
