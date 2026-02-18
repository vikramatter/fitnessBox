import { motion } from 'framer-motion';
import { ChevronLeft, Info } from 'lucide-react';

interface ChallengeHeaderProps {
  currentDay: number;
  totalDays: number;
}

export const ChallengeHeader = ({ currentDay, totalDays }: ChallengeHeaderProps) => {
  return (
    <motion.div
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/50 backdrop-blur-sm sticky top-[73px] z-40"
      data-testid="challenge-header"
    >
      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05, x: -2 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          data-testid="back-button"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </motion.button>
        <div className="h-6 w-px bg-border" />
        <span className="font-semibold" data-testid="day-indicator">
          Day {currentDay} of {totalDays}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-medium" data-testid="challenge-title">9-Day Fitness Challenge</span>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.95 }}
          className="p-1.5 hover:bg-secondary rounded-full transition-colors"
          data-testid="info-button"
        >
          <Info className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};
