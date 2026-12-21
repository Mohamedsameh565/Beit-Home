import styles from './Filters.module.css';

const categories = ['All', 'Villas', 'Apartments', 'Duplex', 'Rent'];

export default function Filters({ active, onChange }) {
  return (
    <div className={styles.chips}>
      {categories.map((c) => (
        <button
          key={c}
          className={active === c ? `${styles.chip} ${styles.chipActive}` : styles.chip}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}