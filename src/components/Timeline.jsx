import React from 'react';
import TimelineCard from './TimelineCard';
import { habitMilestones, generateCustomMilestones } from '../data/habitMilestones';

export default function Timeline({ category, habitName }) {
  const currentSet = habitMilestones[category] || generateCustomMilestones(habitName);

  const steps = [
    { stage: "Today", text: currentSet["1 Month"] ? `You started your journey with ${habitName || category}.` : `Daily practice of ${habitName || category} begins.`, icon: "🌱" },
    { stage: "1 Month", text: currentSet["1 Month"], icon: "🌿" },
    { stage: "6 Months", text: currentSet["6 Months"], icon: "🌳" },
    { stage: "1 Year", text: currentSet["1 Year"], icon: "🏔️" },
    { stage: "5 Years", text: currentSet["5 Years"], icon: "🚀" },
  ];

  return (
    <div className="space-y-5">
      {steps.map((step, idx) => (
        <div key={idx} className="relative flex gap-4">
          {/* Timeline dot + connecting line */}
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-brand-purple ring-4 ring-brand-purple/10 mt-2" />
            {idx < steps.length - 1 && (
              <div className="w-px flex-1 bg-gradient-to-b from-brand-purple/30 to-transparent mt-1" />
            )}
          </div>
          {/* Content */}
          <div className="flex-1 pb-1">
            <div className="d-label mb-1.5">{step.stage}</div>
            <TimelineCard stage={step.stage} text={step.text} icon={step.icon} index={idx} />
          </div>
        </div>
      ))}
    </div>
  );
}