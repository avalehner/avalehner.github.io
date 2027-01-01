import type { ReactEventHandler } from "react";
import type { ProjectPlantProps } from "./ProjectPlant";
import styles from "./css/MaskedPlant.module.css";

type MaskedPlantProps = Pick<ProjectPlantProps, "name" | "imageFile"> & {
  onLoad: ReactEventHandler<HTMLImageElement>;
  siteUrl?: string;
  writingUrl?: string;
};

export default function MaskedPlant({
  name,
  imageFile,
  siteUrl,
  writingUrl,
  onLoad,
}: MaskedPlantProps) {
  const src = import.meta.env.BASE_URL + "plant-images/" + encodeURIComponent(imageFile);
  return (
    <div className={styles.plant}>
      <img src={src} alt="" onLoad={onLoad} />
      {(siteUrl || writingUrl) && (
        <div className={styles.mask}>
          <span className={styles.tint} style={{ maskImage: `url("${src}")` }} />
          <strong>{name}</strong>
          {writingUrl && (
            <a href={writingUrl} aria-label={`See blog post about ${name}`}>
              See blog post <span aria-hidden="true">→</span>
            </a>
          )}
          {siteUrl && (
            <a href={siteUrl} aria-label={`Visit ${name} site`}>
              Visit site <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
