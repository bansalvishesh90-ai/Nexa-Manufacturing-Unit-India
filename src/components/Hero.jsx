import styles from './Hero.module.css';

export default function Hero({ hero }) {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
      <div className={styles.copy}>
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-heading" className={styles.heading}>
          {hero.heading}
        </h1>
        <p className={styles.body}>{hero.body}</p>
        <div className={styles.actions}>
          <a className="button primary" href={hero.primary.href}>
            {hero.primary.label}
          </a>
          <a className="button secondary" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>
      <div className={styles.art}>
        <img src={hero.image} alt={hero.imageAlt} width="1200" height="960" fetchPriority="high" />
      </div>
    </section>
  );
}
