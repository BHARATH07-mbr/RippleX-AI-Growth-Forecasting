import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RippleXGlowIcon } from './RippleXLogo';

const loadingMessages = [
  { emoji: '✨', text: 'Generating Forecast...' },
  { emoji: '📈', text: 'Calculating Growth Trajectory...' },
  { emoji: '🧠', text: 'Analyzing Habit DNA...' },
  { emoji: '🚀', text: 'Building Future Projection...' },
];

export default function LoadingScreen({ onFinish }) {
  const [show, setShow] = useState(true);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 350);
    
    const finishTimer = setTimeout(() => {
      setShow(false);
      clearInterval(msgTimer);
      setTimeout(() => onFinish?.(), 400);
    }, 1400);

    return () => {
      clearTimeout(finishTimer);
      clearInterval(msgTimer);
    };
  }, [onFinish]);

  const current = loadingMessages[msgIndex];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-slate-950"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            <RippleXGlowIcon size={64} />
            
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="text-sm text-slate-400 flex items-center gap-2"
              >
                <span>{current.emoji}</span>
                <span>{current.text}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="inline-flex gap-0.5"
                >
                  <span className="w-1 h-1 rounded-full bg-brand-purple" />
                  <span className="w-1 h-1 rounded-full bg-brand-purple" />
                  <span className="w-1 h-1 rounded-full bg-brand-purple" />
                </motion.span>
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}