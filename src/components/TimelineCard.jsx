import React from 'react';
import { motion } from 'framer-motion';

export default function TimelineCard({ stage, text, icon, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="relative pl-4"
    >
      <div className="card p-4 hover:shadow-sm transition-shadow">
        <div className="flex items-start gap-3">
          <span className="text-lg mt-0.5">{icon}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{text}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}