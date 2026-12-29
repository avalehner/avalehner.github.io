import styles from "./css/AboutPage.module.css";

const placeholder = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;

export default function AboutPage() {
  return (
    <section className={styles.about}>
      <div className={styles.bio} tabIndex={0}>
        <img
          className={styles.landscape}
          src="/IMG_7594.jpg"
          alt="A person sitting on a rocky hillside overlooking the desert at sunset"
        />
        {Array.from({ length: 3 }, (_, index) => (
          <p key={index}>{placeholder}</p>
        ))}
      </div>
    </section>
  );
}
