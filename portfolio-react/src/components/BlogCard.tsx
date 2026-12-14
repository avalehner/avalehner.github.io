import card from "./css/Card.module.css";
import styles from "./css/BlogCard.module.css";

type BlogCardProps = {
  title: string;
  year: number;
  excerpt: string;
  postUrl?: string;
};

export default function BlogCard({ title, year, excerpt, postUrl }: BlogCardProps) {
  return (
    <article className={card.card}>
      <div className={`${card.placeholder} ${styles.preview}`} aria-hidden="true" />
      <div className={card.details}>
        <header className={card.header}>
          <h2 className={`${card.name} ${styles.title}`}>{title}</h2>
          <time className={card.year} dateTime={String(year)}>
            {year}
          </time>
        </header>
        <p className={card.description}>{excerpt}</p>
        <a className={card.link} href={postUrl} aria-label={`Full post: ${title}`}>
          full post <span aria-hidden="true">⟶</span>
        </a>
      </div>
    </article>
  );
}
