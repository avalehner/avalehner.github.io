import ProjectCard from "../components/ProjectCard";
import Stats from "../components/StatsCard";
import { placeholderProjects } from "../data/placeholderProjects";
import styles from "./css/HomePage.module.css";
import layout from "./css/PageLayout.module.css";

export default function HomePage() {
  return (
    <div className={styles.home}>
      <div className={styles.intro}>
        <h1 className={layout.heading}>ava lehner</h1>
        <p className={styles.description}>
          i’m a product engineer and creative developer building experiences at
          the intersection of music, design and technology.
        </p>
        <p className={styles.socials}>
          <span>you can find me on:</span>
          <a href="https://www.linkedin.com/in/avalehner/">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.are.na/ava-catherine">
            Arena <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
      <div className={styles.rectangles} aria-hidden="true">
        <div className={styles.pink} />
        {/* <div className={styles.purple} /> */}
      </div>
      <section className={styles.posts} aria-labelledby="recent-posts">
        <h2 id="recent-posts" className={layout.heading}>
          recent posts
        </h2>
        {placeholderProjects.slice(0, 3).map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </section>
      <div className={styles.sidebar}>
        <Stats />
      </div>
    </div>
  );
}
