import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden mt-6">
      {/* Soft divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-300/40 dark:via-slate-600/40 to-transparent" />
      </div>

      {/* Subtle radial glow behind logo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.06) 0%, transparent 60%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="max-w-md mx-auto text-center space-y-4">
          {/* Brand */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Ripple<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-cyan">X</span>
            </span>
          </div>

          {/* Description */}
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Visualizing how small daily actions<br />
            compound into skills, mindset,<br />
            opportunities, and identity.
          </p>

          {/* Tagline */}
          <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-cyan">
            Small Actions. Massive Futures.
          </p>

          {/* Tech stack badges */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {['React', 'Vite', 'Gemini AI'].map((tech) => (
              <span key={tech}
                className="px-2 py-0.5 rounded-md text-[10px] font-medium
                           bg-slate-100 dark:bg-slate-800/60
                           text-slate-500 dark:text-slate-400
                           border border-slate-200/60 dark:border-slate-700/60"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[10px] text-slate-400 dark:text-slate-500 pt-1">
            &copy; {currentYear} RippleX. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}