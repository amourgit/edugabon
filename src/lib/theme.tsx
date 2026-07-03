import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'default' | 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({
  children,
  defaultTheme = 'default',
  enableDarkMode = true,
}: {
  children: React.ReactNode;
  defaultTheme?: Theme;
  enableDarkMode?: boolean;
}) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('edugabon_theme');
    return (saved as Theme) || defaultTheme;
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedDark = localStorage.getItem('edugabon_dark');
    return savedDark === 'true';
  });

  useEffect(() => {
    localStorage.setItem('edugabon_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('edugabon_dark', String(isDarkMode));
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDarkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
