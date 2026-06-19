import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
  "Small daily actions compound into extraordinary results over time.",
  "Consistency beats intensity. Show up every day.",
  "Your habits shape your identity. Every action is a vote for who you want to be.",
  "The best time to start was yesterday. The next best time is now."
];

export default function InsightCards() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIndex((p) => (p + 1) % quotes.length), 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="d-card-secondary">
      <div className="d-label">Insight</div>
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.3 }}
          className="text-sm text-slate-500 dark:text-slate-400 italic leading-relaxed mt-2"
        >
          "{quotes[index]}"
        </motion.p>
      </AnimatePresence>
    </div>
  );
}