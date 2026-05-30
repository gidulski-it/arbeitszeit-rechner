import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useEffect } from 'react';

/**
 * Theme toggle button with sun/moon icon and animated transition.
 * Persists preference in localStorage and applies data-theme attribute to <html>.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      title={theme === 'light' ? 'Тъмна тема' : 'Светла тема'}
      id="theme-toggle"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
