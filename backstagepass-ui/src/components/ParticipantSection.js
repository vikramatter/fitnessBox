import { motion } from 'framer-motion';

export const ParticipantSection = ({ participants = [], participantCount = 85 }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-card border border-border rounded-xl p-6 mb-6 text-center"
      data-testid="participant-section"
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="text-lg font-semibold">See what others</span>
        {participants.length > 0 && (
          <div className="flex -space-x-2">
            {participants.map((participant) => (
              <motion.img
                key={participant.id}
                whileHover={{ scale: 1.2, zIndex: 10 }}
                src={participant.avatar}
                alt="Participant"
                className="w-8 h-8 rounded-full border-2 border-card"
                data-testid={`participant-avatar-${participant.id}`}
              />
            ))}
          </div>
        )}
        <span className="text-lg font-semibold">shared</span>
      </div>
      <p className="text-muted-foreground text-sm" data-testid="participant-count">
        {participantCount}+ participants already completed
      </p>
    </motion.div>
  );
};
