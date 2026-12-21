import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

 return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      aria-label="Toggle theme"
      title={theme === 'light' ? 'Dark mode' : 'Light mode'}
      style={{
        width: '42px',
        height: '42px',
        border: 'none',
        cursor: 'pointer',
        borderRadius: '50%',
        background: 'var(--brand-soft)',
        color: 'var(--brand)',
        fontSize: '18px',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {theme === 'light' ? '☾' : '☀'}
    </button>
  );
}