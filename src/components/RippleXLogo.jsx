import React from 'react';
import { motion } from 'framer-motion';

export default function RippleXLogo({ size = 'sm', showTagline = false, className = '' }) {
  const sizes = {
    sm: { icon: 'w-7 h-7', text: 'text-sm', tagline: 'text-[10px]' },
    md: { icon: 'w-10 h-10', text: 'text-xl', tagline: 'text-xs' },
    lg: { icon: 'w-16 h-16', text: 'text-3xl', tagline: 'text-sm' },
  };

  const s = sizes[size] || sizes.sm;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-center gap-2.5">
        <div className={`${s.icon} rounded-xl bg-gradient-to-br from-brand-purple via-purple-500 to-brand-cyan flex items-center justify-center text-white font-bold shadow-sm shrink-0`}
          style={{ fontSize: size === 'lg' ? '28px' : size === 'md' ? '20px' : '14px' }}>
          Ω
        </div>
        <div>
          <span className={`${s.text} font-semibold tracking-tight text-slate-900 dark:text-white`}>
            RippleX
          </span>
          {showTagline && (
            <p className={`${s.tagline} text-slate-500 dark:text-slate-400 -mt-0.5`}>
              Small Actions. Massive Futures.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function RippleXBadge({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-brand-purple/10 border border-brand-purple/20 ${className}`}>
      <div className="w-4 h-4 rounded bg-brand-purple flex items-center justify-center text-white font-bold text-[8px]">
        Ω
      </div>
      <span className="text-[10px] font-semibold text-brand-purple uppercase tracking-wider">RippleX</span>
    </div>
  );
}

export function RippleXWatermark({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 opacity-50 ${className}`}>
      <div className="w-5 h-5 rounded-md bg-gradient-to-br from-brand-purple to-brand-cyan flex items-center justify-center text-white font-bold text-[10px]">
        Ω
      </div>
      <div className="text-[10px] text-slate-500">
        <span className="font-semibold">RippleX</span>
        <span className="text-slate-400 mx-1">·</span>
        <span className="text-slate-400">Small Actions. Massive Futures.</span>
      </div>
    </div>
  );
}