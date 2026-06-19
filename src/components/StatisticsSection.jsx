import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiCalendar, FiActivity, FiTrendingUp, FiTarget } from 'react-icons/fi';

const cards = [
  { title: "Daily", key: "daily", suffix: "hrs", icon: FiClock, trend: "15 min/day" },
  { title: "Weekly", key: "weekly", suffix: "hrs", icon: FiCalendar, trend: "7 days of consistency" },
  { title: "Monthly", key: "monthly", suffix: "hrs", icon: FiActivity, trend: "Building momentum" },
  { title: "Yearly", key: "yearly", suffix: "hrs", icon: FiTrendingUp, trend: "↑ Growing steadily" },
  { title: "5 Years", key: "fiveYear", suffix: "hrs", icon: FiTarget, trend: "★ Mastery zone" },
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
          className="d-stat"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">{card.title}</span>
            <card.icon size={13} className="text-slate-400" />
          </div>
          <div className="d-stat-value">
            {stats[card.key]} <span className="text-sm font-normal text-slate-400">{card.suffix}</span>
          </div>
          <div className="d-stat-label">{card.trend}</div>
        </motion.div>
      ))}
    </div>
  );
}