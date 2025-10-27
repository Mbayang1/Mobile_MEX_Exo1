import React, { createContext, useContext, useState, ReactNode } from 'react';

type Theme = {
  background: string;
  text: string;
  card: string;
  primary: string;
};

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
};

const themes: { light: Theme; dark: Theme } = {
  light: {
    background: '#ffffff',
    text: '#000000',
    card: '#f0f0f0',
    primary: '#007AFF',
  },
  dark: {
    background: '#000000',
    text: '#ffffff',
    card: '#1c1c1e',
    primary: '#0A84FF',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const theme = themes[mode];
  const isDark = mode === 'dark';

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
