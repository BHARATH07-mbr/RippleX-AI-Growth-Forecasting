import React from 'react';
import { motion } from 'framer-motion';

const FALLBACK_DNA = {
  Reading:           [{ skill: 'Knowledge',        pct: 95 }, { skill: 'Critical Thinking', pct: 88 }, { skill: 'Focus',            pct: 80 }, { skill: 'Communication',   pct: 74 }],
  Coding:            [{ skill: 'Problem Solving',  pct: 97 }, { skill: 'Logic',             pct: 93 }, { skill: 'Creativity',       pct: 82 }, { skill: 'Persistence',     pct: 88 }],
  Exercise:          [{ skill: 'Health',           pct: 98 }, { skill: 'Discipline',        pct: 94 }, { skill: 'Confidence',       pct: 87 }, { skill: 'Consistency',     pct: 91 }],
  Meditation:        [{ skill: 'Focus',            pct: 96 }, { skill: 'Emotional Control', pct: 93 }, { skill: 'Self-Awareness',   pct: 90 }, { skill: 'Patience',        pct: 85 }],
  Writing:           [{ skill: 'Clarity',          pct: 94 }, { skill: 'Creativity',        pct: 89 }, { skill: 'Persuasion',       pct: 84 }, { skill: 'Discipline',      pct: 80 }],
  'Learning Languages': [{ skill: 'Fluency',       pct: 92 }, { skill: 'Memory',            pct: 86 }, { skill: 'Cultural IQ',      pct: 88 }, { skill: 'Patience',        pct: 82 }],
};

const COLORS = ['#6366F1', '#818CF8', '#06B6D4', '#22C55E', '#8B5CF6', '#3B82F6'];

function buildDNAFromAI(dimensions) {
  return dimensions.slice(0, 6).map((d) => ({
    skill: d.title.split(' ').slice(0, 3).join(' '),
    pct: d.strength,
  }));
}

function buildDNAFallback(category, habitName) {
  if (FALLBACK_DNA[category]) return FALLBACK_DNA[category];
  return [
    { skill: 'Consistency',  pct: 85 },
    { skill: 'Focus',        pct: 80 },
    { skill: 'Discipline',   pct: 88 },
    { skill: 'Growth',       pct: 82 },
    { skill: 'Confidence',   pct: 76 },
    { skill: 'Mastery',      pct: 78 },
  ];
}

export default function HabitDNA({ category, habitName, aiReport }) {
  const bars = aiReport?.dimensions
    ? buildDNAFromAI(aiReport.dimensions)
    : buildDNAFallback(category, habitName);

  return (
    <div className="card p-6">
      <div className="section-title">Habit DNA</div>
      <div className="space-y-4">
        {bars.map((bar, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-slate-700 dark:text-slate-300">{bar.skill}</span>
              <span className="text-xs text-slate-400">{bar.pct}%</span>
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: COLORS[i % COLORS.length], width: 0 }}
                whileInView={{ width: `${bar.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}