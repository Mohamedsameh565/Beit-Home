import { Link } from 'react-router-dom';
import styles from './PropertyCard.module.css';

const formatPrice = (price, type) =>
  type === 'rent'
    ? `${price.toLocaleString('en-US')} EGP / mo`
    : `${price.toLocaleString('en-US')} EGP`;

export default function PropertyCard({ property }) {
  const { id, title, area, price, type, beds, baths, size, image } = property;

  return (
    <Link to={`/property/${id}`} className={styles.link}>
      <article className={styles.card}>
        <div className={styles.media}>
          <img src={image} alt={title} loading="lazy" />
          <span
            className={
              type === 'rent'
                ? `${styles.badge} ${styles.badgeRent}`
                : `${styles.badge} ${styles.badgeSale}`
            }
          >
            {type === 'rent' ? 'For Rent' : 'For Sale'}
          </span>
          <button className={styles.fav} aria-label="Save">
            ♡
          </button>
        </div>

        <div className={styles.body}>
          <p className={styles.price}>{formatPrice(price, type)}</p>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.area}>{area}</p>
          <ul className={styles.meta}>
            <li>{beds} beds</li>
            <li>{baths} baths</li>
            <li>{size} m²</li>
          </ul>
        </div>
      </article>
    </Link>
  );
}