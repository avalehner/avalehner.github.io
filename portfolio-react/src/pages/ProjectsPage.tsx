import Stats from "../components/StatsCard";
import styles from "./css/ProjectsPage.module.css";

export default function ProjectsPage() {
  return (
    <div className={styles.projects}>
      <h1>Projects</h1>
      <Stats />
    </div>
  );
}
