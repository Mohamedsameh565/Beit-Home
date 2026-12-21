import { properties } from '../Data/properties';
import styles from './Dashboard.module.css';

const formatPrice = (price) => `${price.toLocaleString('en-US')} EGP`;

export default function Dashboard() {
  const total = properties.length;
  const forSale = properties.filter((p) => p.type === 'sale').length;
  const forRent = properties.filter((p) => p.type === 'rent').length;

  const cities = new Set(
    properties.map((p) => p.area.split(',').pop().trim())
  );

  const stats = [
    { label: 'Total listings', value: total },
    { label: 'For sale', value: forSale },
    { label: 'For rent', value: forRent },
    { label: 'Cities', value: cities.size },
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Dashboard</h1>
      <p className={styles.sub}>Overview of everything listed on the site.</p>

      <section className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <p className={styles.statLabel}>{stat.label}</p>
            <p className={styles.statValue}>{stat.value}</p>
          </div>
        ))}
      </section>

      <section className={styles.table}>
        <div className={styles.head}>
          <span>Property</span>
          <span>Area</span>
          <span>Type</span>
          <span>Price</span>
        </div>

        {properties.map((p) => (
          <div key={p.id} className={styles.row}>
            <span className={styles.name}>{p.title}</span>
            <span>{p.area}</span>
            <span>{p.type === 'rent' ? 'Rent' : 'Sale'}</span>
            <span className={styles.price}>{formatPrice(p.price)}</span>
          </div>
        ))}
      </section>
    </div>
  );
}