import styles from './Capabilities.module.css';

export default function Capabilities({ heading, intro, items }) {
  return (
    <section id="capabilities" className={`container ${styles.section}`} aria-labelledby="capabilities-heading">
      <p className="eyebrow">CAPABILITIES</p>
      <h2 id="capabilities-heading" className="sectionHeading">
        {heading}
      </h2>
      <p className={styles.intro}>{intro}</p>
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.id}>
            <article className={styles.card}>
              <img src={item.icon} alt="" width="42" height="42" loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
