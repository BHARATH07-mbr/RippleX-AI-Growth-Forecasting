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

const STAGE_COLORS = [
  'text-slate-500 dark:text-slate-400',
  'text-emerald-600 dark:text-emerald-400',
  'text-blue-600 dark:text-blue-400',
  'text-violet-600 dark:text-violet-400',
  'text-brand-purple',
];

function buildFromAI(aiReport) {
  if (!aiReport?.identityLabel) return null;
  const label = aiReport.identityLabel;
  return [
    'Complete Beginner',
    'Early Practitioner',
    'Growing Practitioner',
    'Skilled Practitioner',
    label.charAt(0).toUpperCase() + label.slice(1),
  ];
}

export default function IdentityMap({ category, habitName, aiReport }) {
  const stages = buildFromAI(aiReport) || FALLBACK_IDENTITIES[category] || [
    'Starting Out',
    'Building Habit',
    'Growing Practitioner',
    'Skilled Individual',
    `Dedicated ${habitName || 'Expert'}`,
  ];

  return (
    <div className="card p-6">
      <div className="section-title">Identity Transformation</div>
      <div className="relative pl-6">
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700" />
        <div className="space-y-5">
          {stages.map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative"
            >
              <div className={`absolute -left-[23px] top-1 w-[10px] h-[10px] rounded-full ring-2 ring-brand-purple/20 ${i === stages.length - 1 ? 'bg-brand-purple' : 'bg-slate-300 dark:bg-slate-600'}`} />
              <div className={`text-sm ${STAGE_COLORS[i]} font-medium`}>{stage}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}