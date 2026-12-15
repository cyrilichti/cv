import { useEffect, useState } from 'react';
import { resolveTheme, THEME_STORAGE_KEY, type Theme } from './theme';

// The blocking head script has already applied the accessible manual choice.
function readSavedTheme(): string | null {
  return document.documentElement.getAttribute('data-theme');
}

export function useCvTheme() {
  const [savedTheme, setSavedTheme] = useState<string | null>(null);
  const [systemDark, setSystemDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setSavedTheme(readSavedTheme());
    setSystemDark(media.matches);
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const theme = resolveTheme(savedTheme, systemDark);

  function toggleTheme() {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    setSavedTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Keep the current visit usable when browser storage is unavailable.
    }
  }

  return { theme, toggleTheme };
}
