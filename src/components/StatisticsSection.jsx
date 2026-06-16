import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiCalendar, FiActivity, FiTrendingUp, FiTarget } from 'react-icons/fi';

const cards = [
  { title: "Daily", key: "daily", suffix: "hrs", icon: FiClock },
  { title: "Weekly", key: "weekly", suffix: "hrs", icon: FiCalendar },
  { title: "Monthly", key: "monthly", suffix: "hrs", icon: FiActivity },
  { title: "Yearly", key: "yearly", suffix: "hrs", icon: FiTrendingUp },
  { title: "5 Years", key: "fiveYear", suffix: "hrs", icon: FiTarget },
];

export default function StatisticsSection({ stats, dailyMinutes }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          className="card p-4 hover:shadow-sm transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{card.title}</span>
            <card.icon size={14} className="text-slate-400 dark:text-slate-500" />
          </div>
          <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {stats[card.key]} <span className="text-xs font-normal text-slate-400">{card.suffix}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}