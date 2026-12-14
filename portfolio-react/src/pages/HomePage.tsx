import ProjectCard from "../components/ProjectCard";
import Stats from "../components/StatsCard";
import styles from "./css/HomePage.module.css";
import layout from "./css/PageLayout.module.css";

const placeholderProjects = [
  {
    name: "echotrace",
    siteUrl: "https://echotrace.avalehner.com",
    year: 2026,
    title: "can a song be a database for your memories?",
    description:
      "how i built an interactive web app that allows users to store their memories in .wav files",
  },
  {
    name: "tarolytics",
    siteUrl: "https://tarolytics.app",
    year: 2026,
    title: "can tarot actually tell the future?",
    description:
      "my journey through building a web app to track and analyze tarot readings over time.",
  },
  {
    name: "three.js conf",
    siteUrl: "https://github.com/pmndrs",
    year: 2026,
    title: "working with poimandres",
    description:
      "how i used react three fiber to build an interactive 3d scene for the web.",
  },
];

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
        {placeholderProjects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </section>
      <div className={styles.sidebar}>
        <Stats />
      </div>
    </div>
  );
}
