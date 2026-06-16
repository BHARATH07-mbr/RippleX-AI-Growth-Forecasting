import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingParticles() {
  const particles = Array.from({ length: 8 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((_, idx) => {
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        const randomDuration = 20 + Math.random() * 20;
        const randomSize = 1 + Math.random() * 2;

        return (
          <motion.div
            key={idx}
            className="absolute rounded-full bg-slate-400/10"
            style={{
              top: `${randomY}%`,
              left: `${randomX}%`,
              width: randomSize,
              height: randomSize,
            }}
            animate={{
              y: [0, -60, 0],
            }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        );
      })}
    </div>
  );
}