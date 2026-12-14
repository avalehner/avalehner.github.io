import Stats from "../components/StatsCard";
import styles from "./css/AboutPage.module.css";

export default function AboutPage() {
  return (
    <div className={styles.about}>
      <h1>About</h1>
      <Stats />
    </div>
  );
}
