import React from 'react';
import { motion } from 'framer-motion';

const AVG_HOURS_PER_BOOK = 7;

export default function BooksCounter({ stats }) {
  const tiers = [
    { label: '1 Month', value: Math.floor(stats.monthly / AVG_HOURS_PER_BOOK), icon: '🌿' },
    { label: '6 Months', value: Math.floor((stats.monthly * 6) / AVG_HOURS_PER_BOOK), icon: '🌳' },
    { label: '1 Year', value: Math.floor(stats.yearly / AVG_HOURS_PER_BOOK), icon: '🏔️' },
    { label: '5 Years', value: Math.floor(stats.fiveYear / AVG_HOURS_PER_BOOK), icon: '🚀' },
  ];
  const maxBooks = tiers[3].value || 1;

  return (
    <div className="d-card-secondary">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">📚</span>
        <div className="d-label mb-0">Reading Projection</div>
      </div>
      <div className="grid grid-cols-4 gap-3 mb-4">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50"
          >
            <div className="text-lg mb-0.5">{tier.icon}</div>
            <div className="text-lg font-bold text-brand-purple">{tier.value}</div>
            <div className="text-[10px] text-slate-400">{tier.label}</div>
          </motion.div>
        ))}
      </div>
      <div className="space-y-2">
        {tiers.map((tier, i) => (
          <div key={tier.label} className="flex items-center gap-2">
            <span className="text-[10px] text-slate-400 w-14">{tier.label}</span>
            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-brand-purple"
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max((tier.value / maxBooks) * 100, 2)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
              />
            </div>
            <span className="text-[10px] text-slate-400 w-12 text-right">{tier.value} books</span>
          </div>
        ))}
      </div>
    </div>
  );
}