import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand}>
        <p className={styles.hello}>Find your place</p>
        <h1 className={styles.logo}>Beit·Home</h1>
      </Link>
      <nav className={styles.nav}>
        <Link
          to="/"
          className={
            pathname === '/'
              ? `${styles.navLink} ${styles.navActive}`
              : styles.navLink
          }
        >
          Home
        </Link>
        <Link
          to="/dashboard"
          className={
            pathname === '/dashboard'
              ? `${styles.navLink} ${styles.navActive}`
              : styles.navLink
          }
        >
          Dashboard
        </Link>
      </nav>

      <div className={styles.actions}>
        <ThemeToggle />
        <Link to="/login" className={styles.ghost}>Login</Link>
        <Link to="/Register" className={styles.cta}>Register</Link>

        <div className={styles.avatar}>M</div>
      </div>
    </header>
  );  
}