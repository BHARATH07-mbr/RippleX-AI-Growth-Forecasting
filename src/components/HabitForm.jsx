import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';

const categories = ["Reading", "Coding", "Exercise", "Meditation", "Writing", "Learning Languages", "Custom"];

export default function HabitForm({ currentHabit, setCurrentHabit, dailyMinutes, setDailyMinutes, category, setCategory, onSave }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel bg-white/40 dark:bg-brand-card rounded-2xl p-6 shadow-xl relative z-10 backdrop-blur-md"
    >
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Habit Action Name</label>
          <input
            type="text"
            value={currentHabit}
            onChange={(e) => setCurrentHabit(e.target.value)}
            placeholder="e.g. Algorithmic Problem Solving"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-black/20 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-purple transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Primary Core Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0c0f22] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-purple transition-all"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Daily Commitment (Minutes)</label>
            <input
              type="number"
              min="1"
              max="1440"
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Math.max(1, parseInt(e.target.value) || 0))}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-black/20 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-purple transition-all"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>Commitment Intensity</span>
            <span className="font-bold text-brand-cyan">{dailyMinutes} minutes/day</span>
          </div>
          <input
            type="range"
            min="5"
            max="180"
            step="5"
            value={dailyMinutes <= 180 ? dailyMinutes : 180}
            onChange={(e) => setDailyMinutes(parseInt(e.target.value))}
            className="w-full accent-brand-purple bg-slate-200 dark:bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan shadow-lg shadow-brand-purple/20 hover:shadow-brand-cyan/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
        >
          <FiPlus size={18} /> Update & Save Architecture
        </button>
      </form>
    </motion.div>
  );
}