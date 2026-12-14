import styles from "./css/Card.module.css";
import project from "./css/ProjectCard.module.css";

type ProjectCardProps = {
  name: string;
  siteUrl: string;
  year: number;
  title: string;
  description: string;
};

export default function ProjectCard({
  name,
  siteUrl,
  year,
  title,
  description,
}: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.placeholder} aria-hidden="true" />
      <div className={styles.details}>
        <header className={styles.header}>
          <h3 className={styles.name}>{name}</h3>
          <time className={styles.year} dateTime={String(year)}>
            {year}
          </time>
        </header>
        <p className={project.title}>{title}</p>
        <p className={styles.description}>{description}</p>
        <a className={styles.link} href={siteUrl} aria-label={`${name} site`}>
          site <span aria-hidden="true">⟶</span>
        </a>
      </div>
    </article>
  );
}
