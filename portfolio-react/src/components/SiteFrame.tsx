import type { ReactNode } from "react";
import Stats from "./StatsCard";
import styles from "./css/SiteFrame.module.css";

type SiteFrameProps = {
  children: ReactNode;
};

export default function SiteFrame({ children }: SiteFrameProps) {
  return (
    <div className={styles.frame}>
      <header className={styles.header}>AVA LEHNER</header>
      <main className={styles.content} tabIndex={0}>
        {children}
      </main>
      <footer className={styles.footer}>
        <Stats />
      </footer>
    </div>
  );
}
