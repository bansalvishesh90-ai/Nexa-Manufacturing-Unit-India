import { useState } from 'react';
import styles from './Header.module.css';

export default function Header({ brand, navigation }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.header} id="top">
      <div className={`container ${styles.bar}`}>
        <a className={styles.logo} href="#top" onClick={close}>
          <img src="/assets/brand_logo.svg" alt={brand} width="260" height="64" />
        </a>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav
          id="primary-navigation"
          className={`${styles.nav} ${open ? styles.open : ''}`}
          aria-label="Primary"
        >
          <ul className={styles.list}>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
