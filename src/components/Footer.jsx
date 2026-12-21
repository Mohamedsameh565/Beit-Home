import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.brand}>Beit·Home</p>
      <p className={styles.text}>Find your next home in Egypt.</p>
      <p className={styles.copy}>© 2026 Beit·Home</p>
    </footer>
  );
}