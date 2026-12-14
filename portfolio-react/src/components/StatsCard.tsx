import styles from "./css/StatsCard.module.css";

export default function Stats() {
  return (
    <aside className={styles.stats} aria-labelledby="stats-title">
      <h2 id="stats-title">stats</h2>
      <dl>
        <div>
          <dt>location:</dt>
          <dd>brooklyn, ny</dd>
        </div>
        <div>
          <dt>time:</dt>
          <dd>12:56pm</dd>
        </div>
        <div>
          <dt>weather:</dt>
          <dd>sunny, 68F</dd>
        </div>
        <div>
          <dt>listening:</dt>
          <dd>[insert song]</dd>
        </div>
        <div className={styles.updated}>
          <dt>last updated:</dt>
          <dd>
            <time dateTime="2026-11-24T14:04">11/24/26 2:04pm</time>
          </dd>
        </div>
      </dl>
    </aside>
  );
}
