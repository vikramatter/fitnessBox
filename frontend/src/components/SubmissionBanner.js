import { motion } from 'framer-motion';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export const SubmissionBanner = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.3 },
        colors: ['#E6F6EB', '#4ade80', '#22c55e'],
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="bg-accent border border-border rounded-xl p-6 mb-6 relative overflow-hidden"
      data-testid="submission-banner"
    >
      <div className="absolute top-2 left-4 text-2xl">🎊</div>
      <div className="absolute top-2 right-4 text-2xl">🎉</div>
      <div className="absolute bottom-2 left-8 text-xl">🎈</div>
      <div className="absolute bottom-2 right-8 text-xl">🎊</div>
      
      <motion.h2
        initial={{ y: 10 }}
        animate={{ y: 0 }}
        className="text-xl font-semibold text-center text-accent-foreground"
      >
        Your Submission
      </motion.h2>
    </motion.div>
  );
};
