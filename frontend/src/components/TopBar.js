import { Flame, Bell, Radio } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

export const TopBar = () => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-sm bg-card/95"
      data-testid="top-bar"
    >
      <div className="flex items-center gap-2">
        <Radio className="w-6 h-6" />
        <span className="text-xl font-semibold" data-testid="app-title">BackstagePass</span>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-1 px-3 py-1.5 bg-accent rounded-full cursor-pointer"
          data-testid="streak-indicator"
        >
          <Flame className="w-4 h-4 text-orange-500" />
          <span className="font-semibold text-sm">30</span>
        </motion.div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-secondary rounded-full transition-colors"
          data-testid="notification-bell"
        >
          <Bell className="w-5 h-5" />
        </motion.button>
        <motion.img
          whileHover={{ scale: 1.05 }}
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
          alt="User avatar"
          className="w-10 h-10 rounded-full cursor-pointer border-2 border-border"
          data-testid="user-avatar"
        />
      </div>
    </motion.div>
  );
};
