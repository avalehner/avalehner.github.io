import Stats from "../components/StatsCard";
import styles from "./css/BlogPage.module.css";

export default function BlogPage() {
  return (
    <div className={styles.blog}>
      <h1>Blog</h1>
      <Stats />
    </div>
  );
}
