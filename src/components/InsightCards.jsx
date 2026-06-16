import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
  "Small daily actions compound into extraordinary results over time.",
  "Consistency beats intensity. Show up every day, even when it's hard.",
  "The person you become matters more than what you achieve.",
  "Your habits shape your identity. Every action is a vote for who you want to be.",
  "The best time to start was yesterday. The next best time is now."
];

export default function InsightCards() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card p-5 min-h-[100px] flex items-center">
      <div className="w-full">
        <div className="section-title">Insight</div>
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed"
          >
            "{quotes[index]}"
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}