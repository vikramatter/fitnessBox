import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'light';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <motion.button
      data-testid="theme-toggle-btn"
      onClick={toggleTheme}
      className="relative w-14 h-7 bg-secondary rounded-full p-1 flex items-center cursor-pointer border border-border"
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-5 h-5 bg-primary rounded-full flex items-center justify-center"
        layout
        transition={{
          type: 'spring',
          stiffness: 700,
          damping: 30,
        }}
        animate={{
          x: theme === 'dark' ? 24 : 0,
        }}
      >
        {theme === 'light' ? (
          <Sun className="w-3 h-3 text-primary-foreground" />
        ) : (
          <Moon className="w-3 h-3 text-primary-foreground" />
        )}
      </motion.div>
    </motion.button>
  );
};
