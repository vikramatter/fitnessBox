import { motion } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import { Day } from '../data/mockData';

interface SidebarProps {
  days: Day[];
  currentDay: number;
}

export const Sidebar = ({ days, currentDay }: SidebarProps) => {
  return (
    <div className="w-56 bg-secondary/30 border-r border-border p-4 space-y-2" data-testid="sidebar">
      {days.map((day, index) => (
        <motion.div
          key={day.id}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.05 }}
          className={`relative group ${
            day.isLocked ? 'opacity-60' : 'opacity-100'
          }`}
          data-testid={`day-item-${day.day}`}
        >
          <motion.div
            whileHover={!day.isLocked ? { x: 4 } : {}}
            className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
              currentDay === day.day
                ? 'bg-primary text-primary-foreground shadow-md'
                : day.isCompleted
                ? 'bg-accent text-accent-foreground'
                : 'bg-card text-foreground hover:bg-muted'
            } ${day.isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <span className="font-medium text-sm">Day - {day.day}</span>
            <div className="flex items-center gap-2">
              {day.isCompleted && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                >
                  <Check className="w-4 h-4" data-testid={`day-${day.day}-completed`} />
                </motion.div>
              )}
              {day.isLocked && (
                <Lock className="w-4 h-4" data-testid={`day-${day.day}-locked`} />
              )}
            </div>
          </motion.div>
          {day.isLocked && (
            <div className="absolute inset-0 backdrop-blur-[2px] rounded-lg pointer-events-none" />
          )}
        </motion.div>
      ))}
    </div>
  );
};
