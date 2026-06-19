import React from 'react';
import { motion } from 'framer-motion';

export default function CompoundLineChart({ stats }) {
  const points = [
    { label: 'Day 1', value: stats.daily, x: 0 },
    { label: 'Week', value: stats.weekly, x: 1 },
    { label: 'Month', value: stats.monthly, x: 2 },
    { label: 'Year', value: stats.yearly, x: 3 },
    { label: '5 Year', value: stats.fiveYear, x: 4 },
  ];

  const W = 400, H = 180, padX = 40, padY = 20;
  const maxVal = stats.fiveYear || 1;
  const chartW = W - padX * 2;
  const chartH = H - padY * 2;

  const toCoord = (i, val) => ({
    x: padX + (i / (points.length - 1)) * chartW,
    y: padY + chartH - (val / maxVal) * chartH,
  });

  const coords = points.map((p, i) => toCoord(i, p.value));
  const pathD = coords.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = coords[i - 1];
    const cpX = (prev.x + pt.x) / 2;
    return acc + ` C ${cpX} ${prev.y} ${cpX} ${pt.y} ${pt.x} ${pt.y}`;
  }, '');

  const areaD = pathD + ` L ${coords[coords.length - 1].x} ${padY + chartH} L ${coords[0].x} ${padY + chartH} Z`;

  return (
    <div className="d-card-secondary">
      <div className="d-label mb-3">Compound Growth</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 150 }}>
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const y = padY + chartH - t * chartH;
          return (
            <line key={t} x1={padX} y1={y} x2={W - padX} y2={y}
              stroke="currentColor" strokeWidth="0.5" className="text-slate-200 dark:text-slate-700" strokeDasharray="3 3" />
          );
        })}
        <motion.path d={areaD} fill="#6366F1" opacity={0.06}
          initial={{ opacity: 0 }} animate={{ opacity: 0.06 }} transition={{ duration: 0.8 }} />
        <motion.path d={pathD} fill="none" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: 'easeOut' }} />
        {coords.map((pt, i) => (
          <motion.circle key={i} cx={pt.x} cy={pt.y} r="3.5" fill="#6366F1" stroke="white" strokeWidth="2"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8 + i * 0.1 }} />
        ))}
        {coords.map((pt, i) => (
          <text key={i} x={pt.x} y={H - 4} textAnchor="middle" fontSize="9" fill="currentColor"
            className="text-slate-400 font-medium">{points[i].label}</text>
        ))}
      </svg>
    </div>
  );
}