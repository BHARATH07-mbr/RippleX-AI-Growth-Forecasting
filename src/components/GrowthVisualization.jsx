import React from 'react';
import { motion } from 'framer-motion';

const STAGES = [
  { name: "Seed", color: "#6366F1", desc: "The beginning of your journey." },
  { name: "Sprout", color: "#818CF8", desc: "Early growth taking shape." },
  { name: "Plant", color: "#6366F1", desc: "Building momentum and strength." },
  { name: "Tree", color: "#06B6D4", desc: "Deep roots, visible progress." },
  { name: "Forest", color: "#22C55E", desc: "Compound growth in full effect." }
];

export default function GrowthVisualization({ stageInfo, stats }) {
  const { stage, index } = stageInfo;
  const config = STAGES[index];

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="label">Growth Stage</div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{stage}</h3>
        </div>
        <span className="text-xs font-medium text-brand-purple bg-brand-purple/10 px-2.5 py-1 rounded-full">
          {index + 1}/5
        </span>
      </div>

      {/* SVG */}
      <div className="w-32 h-32 mx-auto mb-4">
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <path d="M20 85 L80 85" strokeWidth="2" strokeLinecap="round" className="stroke-slate-300 dark:stroke-slate-700" />
          
          {index >= 0 && (
            <motion.circle cx="50" cy="82" r="3" fill={config.color}
              initial={{ scale: 0 }} animate={{ scale: 1 }} />
          )}
          {index >= 1 && (
            <motion.path d="M50 82 Q48 70 53 62" stroke={config.color} strokeWidth="2.5" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
          )}
          {index >= 2 && (
            <motion.path d="M53 62 Q62 55 58 48 M53 62 Q42 58 45 50" stroke={config.color} strokeWidth="2" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 }} />
          )}
          {index >= 3 && (
            <motion.path d="M50 82 L50 45 M50 55 L35 40 M50 48 L68 35" stroke={config.color} strokeWidth="3" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
          )}
          {index === 4 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <circle cx="50" cy="35" r="10" fill={config.color} opacity="0.2" />
              <circle cx="30" cy="40" r="7" fill={config.color} opacity="0.15" />
              <circle cx="70" cy="38" r="8" fill={config.color} opacity="0.15" />
            </motion.g>
          )}
        </svg>
      </div>

      {/* Bars */}
      <div className="space-y-2">
        {[
          { label: 'Wk', value: stats.weekly, max: stats.fiveYear },
          { label: 'Mo', value: stats.monthly, max: stats.fiveYear },
          { label: 'Yr', value: stats.yearly, max: stats.fiveYear },
          { label: '5Y', value: stats.fiveYear, max: stats.fiveYear },
        ].map((bar, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-[10px] font-medium text-slate-400 w-5 text-right">{bar.label}</span>
            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: config.color }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.max((bar.value / bar.max) * 100, 2)}%` }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              />
            </div>
            <span className="text-[10px] text-slate-400 w-10 text-right">{bar.value}h</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-4 italic">
        {config.desc}
      </p>
    </div>
  );
}