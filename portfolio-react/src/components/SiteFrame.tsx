import Listening from "./Listening";
import { useEffect, useState, type ReactNode } from "react";
import { getBrooklynWeather } from "./brooklynWeather";
import { formatDeployment, getLastDeployment } from "./pagesDeployment";
import styles from "./css/SiteFrame.module.css";

type SiteFrameProps = {
  activeHash: string;
  children: ReactNode;
};

const brooklynClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function getBrooklynTime() {
  return brooklynClock.format().toLowerCase().replace(/\s/g, "");
}

export default function SiteFrame({ activeHash, children }: SiteFrameProps) {
  const [time, setTime] = useState(getBrooklynTime);
  const [weather, setWeather] = useState("loading…");
  const [lastUpdated, setLastUpdated] = useState<string | null>();

  useEffect(() => {
    const controller = new AbortController();
    void getLastDeployment(controller.signal).then((timestamp) => {
      if (!controller.signal.aborted) setLastUpdated(timestamp);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function refreshWeather() {
      try {
        const report = await getBrooklynWeather(signal);
        if (!signal.aborted) setWeather(report);
      } catch {
        if (!signal.aborted) setWeather("unavailable");
      }
    }

    void refreshWeather();
    const interval = window.setInterval(refreshWeather, 15 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => setTime(getBrooklynTime()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className={styles.frame}>
      <header className={styles.header}>
        <nav aria-label="Main">
          <a href="#/" aria-current={activeHash === "#/" ? "page" : undefined}>
            home
          </a>
          <a
            href="#/about"
            aria-current={activeHash === "#/about" ? "page" : undefined}
          >
            about
          </a>
          <a className={styles.siteTitle} href="#/">
            AVA LEHNER
          </a>
          <a href="https://drive.google.com/file/d/1OaRJcj8NNyL3DOy6YKQj-BNAZ58AsvUK/view?usp=sharing">
            resume
          </a>
          <a
            href="https://github.com/avalehner"
            aria-current={activeHash === "#/projects" ? "page" : undefined}
          >
            github
          </a>
        </nav>
      </header>
      <main className={styles.content} tabIndex={0}>
        {children}
      </main>
      <footer className={styles.footer}>
        <dl>
          <div>
            <dt>location:</dt>
            <dd>brooklyn, ny</dd>
          </div>
          <div>
            <dt>weather:</dt>
            <dd>{weather}</dd>
          </div>
          <div>
            <dt>listening:</dt>
            <dd>
              <Listening />
            </dd>
          </div>
          <div>
            <dt>time:</dt>
            <dd>{time}</dd>
          </div>
          <div>
            <dt>last updated:</dt>
            <dd>
              {lastUpdated ? (
                <time dateTime={lastUpdated}>
                  {formatDeployment(lastUpdated)}
                </time>
              ) : lastUpdated === undefined ? (
                "loading…"
              ) : (
                "unavailable"
              )}
            </dd>
          </div>
        </dl>
      </footer>
    </div>
  );
}
