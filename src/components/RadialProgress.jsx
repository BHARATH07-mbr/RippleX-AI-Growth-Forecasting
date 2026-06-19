import React from 'react';
import { motion } from 'framer-motion';

function Ring({ value, max, label, color, size = 72, stroke = 5, delay = 0 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const progress = Math.min(value / max, 1);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke="currentColor" strokeWidth={stroke} className="text-slate-100 dark:text-slate-800" />
          <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke={color} strokeWidth={stroke} strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ * (1 - progress) }}
            transition={{ duration: 0.8, delay, ease: 'easeOut' }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{value}</span>
        </div>
      </div>
      <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{label}</span>
    </div>
  );
}

export default function RadialProgress({ stats }) {
  const max = stats.fiveYear || 1;
  return (
    <div className="d-card-secondary">
      <div className="d-label mb-3">Growth Breakdown</div>
      <div className="flex items-end justify-around flex-wrap gap-4 pt-2">
        {[
          { label: 'Daily', value: stats.daily, color: '#6366F1', delay: 0 },
          { label: 'Weekly', value: stats.weekly, color: '#818CF8', delay: 0.1 },
          { label: 'Monthly', value: stats.monthly, color: '#06B6D4', delay: 0.2 },
          { label: 'Yearly', value: stats.yearly, color: '#22C55E', delay: 0.3 },
          { label: '5 Years', value: stats.fiveYear, color: '#6366F1', delay: 0.4 },
        ].map((r, i) => (
          <Ring key={i} value={r.value} max={max} label={r.label} color={r.color}
            size={i === 4 ? 82 : 68} stroke={5} delay={r.delay} />
        ))}
      </div>
    </div>
  );
}