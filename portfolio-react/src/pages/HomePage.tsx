import Stats from "../components/StatsCard";
import styles from "./css/HomePage.module.css";

export default function HomePage() {
  return (
    <div className={styles.home}>
      <Stats />
    </div>
  );
}
