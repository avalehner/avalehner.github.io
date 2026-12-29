import { useState } from "react";
import styles from "./css/ProjectPlant.module.css";

type ProjectPlantProps = {
  name: string;
  description: string;
  siteUrl: string;
  imageFile: string;
  /** Image bounds in CSS pixels. Supply either or both to fit without stretching. */
  imageWidth?: number;
  imageHeight?: number;
};

export default function ProjectPlant({
  name,
  description,
  siteUrl,
  imageFile,
  imageWidth,
  imageHeight,
}: ProjectPlantProps) {
  const [aspectRatio, setAspectRatio] = useState<number>();
  const width = imageHeight !== undefined && aspectRatio
    ? Math.min(imageWidth ?? Infinity, imageHeight * aspectRatio)
    : imageWidth;

  return (
    <div className={styles.plant} style={{ width }}>
      <a className={styles.project} href={siteUrl}>
        <div className={styles.artwork} style={{ maxWidth: width }}>
          <img
            src={`${import.meta.env.BASE_URL}plant-images/${imageFile}`}
            alt=""
            onLoad={({ currentTarget: image }) =>
              setAspectRatio(image.naturalWidth / image.naturalHeight)
            }
          />
        </div>
        <span data-reserve className={styles.label}>
          <span className={styles.name}>{name}</span>
          <span className={styles.description}>{description}</span>
        </span>
      </a>
    </div>
  );
}
