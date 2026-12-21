import { useParams, Link } from 'react-router-dom';
import { properties } from '../data/properties';
import styles from './PropertyDetails.module.css';

const formatPrice = (price, type) =>
  type === 'rent'
    ? `${price.toLocaleString('en-US')} EGP / mo`
    : `${price.toLocaleString('en-US')} EGP`;

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((p) => String(p.id) === id);

  if (!property) {
    return (
      <div className={styles.notFound}>
        <p>Property not found.</p>
        <Link to="/" className={styles.back}>Back to listings</Link>
      </div>
    );
  }

  const { title, area, price, type, beds, baths, size, image } = property;

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>Back to listings</Link>

      <div className={styles.hero}>
        <img src={image} alt={title} />
        <span className={type === 'rent' ? styles.badgeRent : styles.badgeSale}>
          {type === 'rent' ? 'For Rent' : 'For Sale'}
        </span>
      </div>

      <div className={styles.content}>
        <p className={styles.price}>{formatPrice(price, type)}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.area}>{area}</p>

        <ul className={styles.meta}>
          <li><strong>{beds}</strong> Beds</li>
          <li><strong>{baths}</strong> Baths</li>
          <li><strong>{size}</strong> m²</li>
        </ul>

        <p className={styles.desc}>
          {beds} bedroom {type === 'rent' ? 'rental' : 'home'} in {area} with{' '}
          {baths} bathrooms and {size} m² of space. Contact us to arrange a viewing.
        </p>

        <div className={styles.actions}>
          <a href="tel:+201000000000" className={styles.call}>Call</a>
          <a
            href="https://wa.me/201000000000"
            target="_blank"
            rel="noreferrer"
            className={styles.whatsapp}
          >
            WhatsApp
          </a>
          <button
            className={styles.share}
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
          >
            Share
          </button>
        </div>
      </div>
    </div>
  );
}