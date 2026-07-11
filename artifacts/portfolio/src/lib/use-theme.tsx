import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'neural' | 'clean' | 'y2k';

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
}>({ theme: 'neural', setTheme: () => {} });

const STORAGE_KEY = 'zainab-portfolio-theme';

function isTheme(value: string | null): value is Theme {
  return value === 'neural' || value === 'clean' || value === 'y2k';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'neural';
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isTheme(stored) ? stored : 'neural';
  });

  const setTheme = (next: Theme) => {
    setThemeState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-neural', 'theme-clean', 'theme-y2k', 'dark', 'light');
    
    root.classList.add(`theme-${theme}`);
    
    // Tailwind base adaptations if using standard utility classes
    if (theme === 'neural') root.classList.add('dark');
    if (theme === 'clean') root.classList.add('light');
    if (theme === 'y2k') root.classList.add('dark');
    
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
