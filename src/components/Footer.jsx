import styles from './Footer.module.css';

export default function Footer({ brand, footer }) {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <a href="#top" className={styles.logo}>
            <img src="/assets/brand_logo.svg" alt={brand} width="260" height="64" loading="lazy" />
          </a>
          <nav aria-label="Footer">
            <ul className={styles.links}>
              {footer.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className={styles.tagline}>{footer.tagline}</p>
        <section id="privacy" className={styles.privacy} aria-labelledby="privacy-heading">
          <h2 id="privacy-heading">{footer.privacyTitle}</h2>
          <p>{footer.privacyBody}</p>
        </section>
        <p className={styles.copyright}>{footer.copyright}</p>
      </div>
    </footer>
  );
}
