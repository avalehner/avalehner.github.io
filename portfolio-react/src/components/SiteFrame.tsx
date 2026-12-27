import { useEffect, useState, type ReactNode } from "react";
import { getBrooklynWeather } from "./brooklynWeather";
import styles from "./css/SiteFrame.module.css";

type SiteFrameProps = {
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

export default function SiteFrame({ children }: SiteFrameProps) {
  const [time, setTime] = useState(getBrooklynTime);
  const [weather, setWeather] = useState("loading…");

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
      <header className={styles.header}>AVA LEHNER</header>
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
            <dt>time:</dt>
            <dd>{time}</dd>
          </div>
          <div>
            <dt>weather:</dt>
            <dd>{weather}</dd>
          </div>
          <div>
            <dt>listening:</dt>
            <dd>[insert song]</dd>
          </div>
          <div>
            <dt>last updated:</dt>
            <dd>
              <time dateTime="2026-11-24T14:04">11/24/26 2:04pm</time>
            </dd>
          </div>
        </dl>
      </footer>
    </div>
  );
}
