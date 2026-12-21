import { useState } from 'react';
import { properties } from '../Data/properties';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import PropertyCard from '../components/PropertyCard';
import styles from './Home.module.css';

export default function Home() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const visible = properties.filter((p) => {
    const name = p.title.toLowerCase();

    let matchesCategory = true;
    if (active === 'Rent') matchesCategory = p.type === 'rent';
    if (active === 'Villas') matchesCategory = name.includes('villa');
    if (active === 'Apartments') {
      matchesCategory = name.includes('apartment') || name.includes('studio');
    }
    if (active === 'Duplex') matchesCategory = name.includes('duplex');
   const text = `${p.title} ${p.area}`.toLowerCase();
    const matchesQuery = query.trim() === '' || text.includes(query.toLowerCase());

    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <SearchBar value={query} onChange={setQuery} />
      <Filters active={active} onChange={setActive} />

      <p className={styles.count}>{visible.length} properties found</p>

      <section className={styles.list}>
        {visible.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
        {visible.length === 0 && (
          <p className={styles.empty}>No properties match your search.</p>
        )}
      </section>
    </div>
  );
}
