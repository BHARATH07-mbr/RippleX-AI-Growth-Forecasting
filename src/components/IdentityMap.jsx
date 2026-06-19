import React from 'react';
import { motion } from 'framer-motion';

const FALLBACK_IDENTITIES = {
  Reading:           ['Curious Reader', 'Consistent Learner', 'Critical Thinker', 'Knowledge Builder', 'Lifelong Learner'],
  Coding:            ['Beginner Coder', 'Problem Solver', 'Project Builder', 'Software Developer', 'Engineering Expert'],
  Exercise:          ['Beginner', 'Active Person', 'Disciplined Individual', 'Health Builder', 'Fitness-Oriented Person'],
  Meditation:        ['Restless Mind', 'Mindful Beginner', 'Calm Practitioner', 'Emotionally Aware', 'Grounded Presence'],
  Writing:           ['Hesitant Writer', 'Regular Writer', 'Developing Voice', 'Confident Communicator', 'Influential Author'],
  'Learning Languages': ['Monolingual', 'Language Learner', 'Conversational Speaker', 'Fluent Communicator', 'Global Citizen'],
};

const STAGE_ICONS = ['○', '○', '○', '●', '★'];
const STAGE_COLORS = [
  'text-slate-400 dark:text-slate-500',
  'text-emerald-500 dark:text-emerald-400',
  'text-blue-500 dark:text-blue-400',
  'text-violet-500 dark:text-violet-400',
  'text-brand-purple',
];
const STAGE_DOTS = [
  'bg-slate-300 dark:bg-slate-600',
  'bg-emerald-400',
  'bg-blue-400',
  'bg-violet-400',
  'bg-brand-purple',
];

function buildFromAI(aiReport) {
  if (!aiReport?.identityLabel) return null;
  const label = aiReport.identityLabel;
  return ['Complete Beginner', 'Early Practitioner', 'Growing Practitioner', 'Skilled Practitioner',
    label.charAt(0).toUpperCase() + label.slice(1)];
}

export default function IdentityMap({ category, habitName, aiReport }) {
  const stages = buildFromAI(aiReport) || FALLBACK_IDENTITIES[category] || [
    'Starting Out', 'Building Habit', 'Growing Practitioner', 'Skilled Individual',
    `Dedicated ${habitName || 'Expert'}`,
  ];

  return (
    <div className="d-card-secondary">
      <div className="d-label mb-4">Identity Transformation</div>
      <div className="relative pl-8">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-purple/30 via-brand-purple/15 to-transparent" />
        <div className="space-y-5">
          {stages.map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative flex items-center gap-3"
            >
              <div className={`absolute -left-[27px] w-3 h-3 rounded-full ring-2 ring-brand-purple/10 flex items-center justify-center ${STAGE_DOTS[i]}`}>
                <span className="text-[6px] text-white font-bold">{i === stages.length - 1 ? '★' : i < 3 ? '✓' : ''}</span>
              </div>
              <div className={`text-sm font-medium ${STAGE_COLORS[i]} flex-1`}>{stage}</div>
              {i === stages.length - 1 && (
                <span className="d-badge-purple text-[9px]">Current</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}