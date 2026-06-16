import React from 'react';
import TimelineCard from './TimelineCard';
import { habitMilestones, generateCustomMilestones } from '../data/habitMilestones';

export default function Timeline({ category, habitName }) {
  const currentSet = habitMilestones[category] || generateCustomMilestones(habitName);

  const steps = [
    { stage: "Today", text: currentSet["1 Month"] ? `You started your journey with ${habitName || category}. The foundation is set.` : `Initiated daily practice of ${habitName || category}.`, icon: "🌱" },
    { stage: "1 Month", text: currentSet["1 Month"], icon: "🌿" },
    { stage: "6 Months", text: currentSet["6 Months"], icon: "🌳" },
    { stage: "1 Year", text: currentSet["1 Year"], icon: "🏔️" },
    { stage: "5 Years", text: currentSet["5 Years"], icon: "🚀" },
  ];

  return (
    <div className="space-y-4">
      {steps.map((step, idx) => (
        <div key={idx} className="relative flex gap-4">
          {/* Timeline dot */}
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-brand-purple ring-2 ring-brand-purple/20 mt-2" />
            {idx < steps.length - 1 && (
              <div className="w-px flex-1 bg-slate-200 dark:bg-slate-700 mt-1" />
            )}
          </div>
          {/* Content */}
          <div className="flex-1 pb-4">
            <div className="text-xs font-semibold text-brand-purple mb-1">{step.stage}</div>
            <div className="card p-4">
              <div className="flex items-start gap-2">
                <span className="text-lg">{step.icon}</span>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{step.text}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}