import React from 'react';
import { motion } from 'framer-motion';
import { FiZap } from 'react-icons/fi';

const categories = ["Reading", "Coding", "Exercise", "Meditation", "Writing", "Learning Languages", "Custom"];

export default function HeroSection({ currentHabit, setCurrentHabit, dailyMinutes, setDailyMinutes, category, setCategory, onGenerate, onSave }) {
  return (
    <div className="max-w-2xl mx-auto text-center pt-16 pb-8">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight"
      >
        Small Actions.
        <br />
        <span className="text-brand-purple">Massive Futures.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-3 text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto"
      >
        Visualize how today's habits shape the person you become tomorrow.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8"
      >
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1.5 text-left">
                Habit
              </label>
              <input
                type="text"
                value={currentHabit}
                onChange={(e) => setCurrentHabit(e.target.value)}
                placeholder="e.g. Reading"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-purple focus:border-brand-purple text-sm transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1.5 text-left">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-purple focus:border-brand-purple text-sm transition-all"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1.5 text-left">
                Min / Day
              </label>
              <input
                type="number"
                min="1"
                max="1440"
                value={dailyMinutes}
                onChange={(e) => setDailyMinutes(Math.max(1, parseInt(e.target.value) || 0))}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-purple focus:border-brand-purple text-sm transition-all"
              />
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-400 mb-1.5">
              <span>Time commitment</span>
              <span className="text-brand-purple font-medium">{dailyMinutes} min/day</span>
            </div>
            <input
              type="range"
              min="5"
              max="180"
              step="5"
              value={dailyMinutes <= 180 ? dailyMinutes : 180}
              onChange={(e) => setDailyMinutes(parseInt(e.target.value))}
              className="w-full accent-brand-purple bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none h-1.5 cursor-pointer"
            />
          </div>

          <button
            onClick={() => { onSave(); onGenerate(); }}
            className="w-full mt-4 py-2.5 px-4 rounded-lg font-semibold text-white bg-brand-purple hover:bg-brand-blue active:scale-[0.98] transition-all text-sm flex items-center justify-center gap-2"
          >
            <FiZap size={16} />
            Generate Forecast
          </button>
        </div>
      </motion.div>
    </div>
  );
}