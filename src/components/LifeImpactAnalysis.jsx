import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BooksCounter from './BooksCounter';
import { FiZap, FiRefreshCw } from 'react-icons/fi';

const timeframes = ['1 Month', '6 Months', '1 Year', '5 Years'];
const timeframeIcons = { '1 Month': '🌿', '6 Months': '🌳', '1 Year': '🏔️', '5 Years': '🚀' };

const DIMENSION_LIMITS = {
  Reading: ['Mindset & Thinking', 'Personal Growth', 'Opportunities', 'Identity Transformation'],
  Coding: ['Mindset & Thinking', 'Personal Growth', 'Opportunities', 'Identity Transformation'],
  Exercise: ['Discipline & Consistency', 'Personal Growth', 'Wellbeing & Mental Health', 'Identity Transformation'],
  Meditation: ['Mindset & Thinking', 'Wellbeing & Mental Health', 'Personal Growth', 'Identity Transformation'],
  Writing: ['Mindset & Thinking', 'Personal Growth', 'Opportunities', 'Identity Transformation'],
  'Learning Languages': ['Mindset & Thinking', 'Personal Growth', 'Opportunities', 'Identity Transformation'],
};

function ImpactCard({ dimension, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.06 }}
      className="d-card-secondary"
    >
      <div className="flex items-start gap-3 mb-3">
        <span className="text-xl">{dimension.icon}</span>
        <div>
          <div className="d-label">{dimension.category}</div>
          <h5 className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-0.5">{dimension.title}</h5>
        </div>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{dimension.desc}</p>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-brand-purple"
            initial={{ width: 0 }}
            whileInView={{ width: `${dimension.strength}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.06 + 0.2 }}
          />
        </div>
        <span className="text-xs text-slate-400 w-8 text-right">{dimension.strength}%</span>
      </div>
    </motion.div>
  );
}

export default function LifeImpactAnalysis({ category, habitName, stats, dailyMinutes, aiReport, aiLoading, aiError, onGenerate }) {
  const [activeTimeframe, setActiveTimeframe] = useState('5 Years');
  const stageData = aiReport?.timeline?.[activeTimeframe];
  const isReading = category === 'Reading' || (habitName && habitName.toLowerCase().includes('read'));

  const relevantCategories = DIMENSION_LIMITS[category] || Object.keys(DIMENSION_LIMITS).flatMap(k => DIMENSION_LIMITS[k].slice(0, 4));
  const filteredDimensions = aiReport?.dimensions?.filter(dim => relevantCategories.includes(dim.category)) || [];

  return (
    <div className="space-y-6">
      <div className="d-section-header">
        <div className="d-label">Impact</div>
        <div className="d-title">Life Impact Analysis</div>
        <div className="d-sub">How your habit reshapes your life dimensions</div>
      </div>

      <div className="flex flex-col items-center gap-3">
        {!aiReport && !aiLoading && (
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-md">
            Generate an analysis for <span className="font-semibold text-slate-700 dark:text-slate-200">{habitName || category}</span> at {dailyMinutes} min/day.
          </p>
        )}
        <button onClick={onGenerate} disabled={aiLoading} className="d-btn-primary">
          {aiLoading ? (
            <><FiRefreshCw className="animate-spin" size={14} /> Analyzing...</>
          ) : aiReport ? (
            <><FiRefreshCw size={14} /> Regenerate</>
          ) : (
            <><FiZap size={14} /> Generate Analysis</>
          )}
        </button>
        {aiError && (
          <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-lg">{aiError}</p>
        )}
      </div>

      {aiLoading && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mb-4">
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="w-4 h-4 border-2 border-brand-purple/30 border-t-brand-purple rounded-full" />
            <span>Generating your personalized impact analysis...</span>
          </div>
          <div className="space-y-3 animate-pulse">
            {[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-slate-100 dark:bg-slate-800 rounded-xl" />)}
          </div>
        </div>
      )}

      <AnimatePresence>
        {aiReport && !aiLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Timeframe switcher */}
            <div className="flex flex-wrap gap-2">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => setActiveTimeframe(tf)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all
                    ${activeTimeframe === tf
                      ? 'bg-brand-purple text-white border-brand-purple'
                      : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-brand-purple/30'
                    }`}
                >
                  {timeframeIcons[tf]} {tf}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {stageData && (
                <motion.div
                  key={activeTimeframe}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="d-card-secondary"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{timeframeIcons[activeTimeframe]}</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{activeTimeframe} — {habitName || category}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { key: 'skillGrowth', icon: '🛠️', label: 'Skill Growth' },
                      { key: 'lifeImpact', icon: '🌱', label: 'Life Impact' },
                      { key: 'mindsetShift', icon: '🧠', label: 'Mindset Shift' },
                      { key: 'futureOpportunities', icon: '🚀', label: 'Opportunities' },
                    ].map(({ key, icon, label }) => (
                      <div key={key} className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span>{icon}</span>
                          <span className="d-label">{label}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{stageData[key]}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {isReading && stats && <BooksCounter stats={stats} />}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(filteredDimensions.length > 0 ? filteredDimensions : aiReport.dimensions).map((dim, i) => (
                <ImpactCard key={i} dimension={dim} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}