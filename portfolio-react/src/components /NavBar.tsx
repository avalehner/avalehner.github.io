import styles from "./css/NavBar.module.css";

const resumeUrl =
  "https://drive.google.com/file/d/1OaRJcj8NNyL3DOy6YKQj-BNAZ58AsvUK/view?usp=sharing";

export default function NavBar() {
  return (
    <nav className={styles.navBar} aria-label="Main">
      <a href="#/">Home</a>
      <a href="#/projects">Projects</a>
      <a href="#/blog">Blog</a>
      <a href="#/about">About</a>
      <a href={resumeUrl || undefined}>Resume</a>
      <a href="mailto:avalehner@gmail.com">Email</a>
    </nav>
  );
}
