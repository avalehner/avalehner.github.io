import styles from "./css/ProjectPlant.module.css";

type ProjectPlantProps = {
  romanNumeral: string;
  name: string;
  description: string;
  siteUrl: string;
  imageFile: string;
};

export default function ProjectPlant({
  romanNumeral,
  name,
  description,
  siteUrl,
  imageFile,
}: ProjectPlantProps) {
  return (
    <div className={styles.plant}>
      <span className={styles.numeral}>{romanNumeral}</span>
      <a className={styles.project} href={siteUrl}>
        <img
          src={`${import.meta.env.BASE_URL}plant-images/${imageFile}`}
          alt=""
        />
        <span className={styles.label}>
          <span className={styles.name}>{name}</span>
          <span className={styles.description}>{description}</span>
        </span>
      </a>
    </div>
  );
}
