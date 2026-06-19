import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZap, FiRefreshCw, FiTarget } from 'react-icons/fi';
import { RippleXBadge } from './RippleXLogo';

export default function FutureYouCard({ category, habitName, dailyMinutes, aiReport, aiLoading, onGenerate }) {
  const displayName = habitName || category || 'your habit';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      className="d-card overflow-hidden border-brand-purple/20"
    >
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <RippleXBadge />
          <div>
            <div className="d-label">Vision</div>
            <div className="d-title">Future Projection</div>
            <div className="d-sub">Your 5-year future self narrative</div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!aiReport && !aiLoading && (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-5 text-center py-4">
              <FiTarget size={32} className="text-slate-300 dark:text-slate-600" />
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
                Generate an analysis to see your personalized future self for <span className="font-semibold text-slate-700 dark:text-slate-300">{displayName}</span>.
              </p>
              <button onClick={onGenerate} className="d-btn-primary">
                <FiZap size={15} /> Generate Analysis
              </button>
            </motion.div>
          )}

          {aiLoading && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 py-2">
              <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                <FiRefreshCw className="animate-spin" size={14} />
                <span>Generating your future self narrative...</span>
              </div>
              <div className="space-y-2 animate-pulse">
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-full" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-3/4" />
              </div>
            </motion.div>
          )}

          {aiReport && !aiLoading && (
            <motion.div key="report" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="text-base md:text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-medium italic border-l-2 border-brand-purple/30 pl-4">
                "{aiReport.futureYou}"
              </div>

              {aiReport.identityLabel && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-purple/10 border border-brand-purple/20">
                  <span className="d-badge-purple">Becoming: {aiReport.identityLabel}</span>
                </div>
              )}

              <div className="pt-5 border-t border-slate-200/60 dark:border-slate-700/60 grid grid-cols-3 gap-4">
                {[
                  { label: 'Hours Invested', value: `${aiReport.totalHrs}+` },
                  { label: 'Pace', value: aiReport.pace ? aiReport.pace.charAt(0).toUpperCase() + aiReport.pace.slice(1) : '—' },
                  { label: 'Domain', value: aiReport.domain ? aiReport.domain.charAt(0).toUpperCase() + aiReport.domain.slice(1) : '—' },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="d-stat-value text-lg">{item.value}</div>
                    <div className="d-stat-label">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center pt-2">
                <button onClick={onGenerate} className="d-btn-ghost">
                  <FiRefreshCw size={12} /> Regenerate
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}