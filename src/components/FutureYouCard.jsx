import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZap, FiRefreshCw } from 'react-icons/fi';
import { RippleXBadge } from './RippleXLogo';

export default function FutureYouCard({ category, habitName, dailyMinutes, aiReport, aiLoading, onGenerate }) {
  const displayName = habitName || category || 'your habit';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      className="card overflow-hidden border-brand-purple/20"
    >
      <div className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <RippleXBadge />
          <div>
            <div className="section-title mb-0">Future Projection</div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Your 5-year future self narrative</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!aiReport && !aiLoading && (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-start gap-4">
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Generate an analysis to see your personalized future self narrative for {displayName}.
              </p>
              <button onClick={onGenerate} className="btn-primary">
                <FiZap size={14} /> Generate Analysis
              </button>
            </motion.div>
          )}

          {aiLoading && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <FiRefreshCw className="animate-spin" size={14} />
                <span>Generating your future self narrative...</span>
              </div>
              <div className="space-y-2 animate-pulse">
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-full" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
              </div>
            </motion.div>
          )}

          {aiReport && !aiLoading && (
            <motion.div key="report" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="text-base md:text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-medium italic">
                "{aiReport.futureYou}"
              </div>

              {aiReport.identityLabel && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-purple/10 border border-brand-purple/20">
                  <span className="text-xs font-semibold text-brand-purple">Becoming: {aiReport.identityLabel}</span>
                </div>
              )}

              <div className="pt-5 border-t border-slate-200 dark:border-slate-700 grid grid-cols-3 gap-4">
                {[
                  { label: 'Hours Invested', value: `${aiReport.totalHrs}+` },
                  { label: 'Pace', value: aiReport.pace ? aiReport.pace.charAt(0).toUpperCase() + aiReport.pace.slice(1) : '—' },
                  { label: 'Domain', value: aiReport.domain ? aiReport.domain.charAt(0).toUpperCase() + aiReport.domain.slice(1) : '—' },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.value}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>

              <button onClick={onGenerate} className="btn-ghost text-xs">
                <FiRefreshCw size={12} /> Regenerate
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}