import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';
import notFoundImg from '../assets/imges/beit-home-icon.svg';



export default function NotFound() {
  return (
    <div className={styles.page}>
      <img className={styles.image} src={notFoundImg} alt="photo" />
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>The page you are looking for does not exist.</p>
      <Link className={styles.button} to="/">Back to home</Link>
    </div>
  );
}
