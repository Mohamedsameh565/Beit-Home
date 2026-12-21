import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.search}>
      <input
        className={styles.input}
        placeholder="Search city, area or compound"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button className={styles.filterBtn} aria-label="Filters">
        ☰
      </button>
    </div>
  );
}