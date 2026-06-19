import React from 'react';

// ─── Minimal Ripple Icon SVG ─────────────────────────────────────────────────
// 3 thin concentric circles radiating from a central dot
// Clean, minimalist, inspired by Linear / Stripe / Vercel design language
function RippleIcon({ size = 24, animated = false }) {
  const center = size / 2;
  const s = 0.88;
  const dotR = size * 0.05 * s;
  const ring1 = size * 0.18 * s;
  const ring2 = size * 0.36 * s;
  const ring3 = size * 0.54 * s;
  const sw = Math.max(1.2, size * 0.055);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="ripple-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Ring 3 — outermost */}
      <circle
        cx={center}
        cy={center}
        r={ring3}
        stroke="url(#ripple-grad)"
        strokeWidth={sw * 0.65}
        opacity={0.25}
        fill="none"
        strokeLinecap="round"
        className={animated ? 'animate-ping' : ''}
        style={animated ? { animationDelay: '0.6s', animationDuration: '3s' } : undefined}
      />

      {/* Ring 2 — middle */}
      <circle
        cx={center}
        cy={center}
        r={ring2}
        stroke="url(#ripple-grad)"
        strokeWidth={sw * 0.80}
        opacity={0.50}
        fill="none"
        strokeLinecap="round"
        className={animated ? 'animate-ping' : ''}
        style={animated ? { animationDelay: '0.3s', animationDuration: '3s' } : undefined}
      />

      {/* Ring 1 — inner */}
      <circle
        cx={center}
        cy={center}
        r={ring1}
        stroke="url(#ripple-grad)"
        strokeWidth={sw}
        opacity={0.85}
        fill="none"
        strokeLinecap="round"
        className={animated ? 'animate-ping' : ''}
        style={animated ? { animationDuration: '3s' } : undefined}
      />

      {/* Center dot — the seed action */}
      <circle
        cx={center}
        cy={center}
        r={dotR}
        fill="url(#ripple-grad)"
        opacity={0.95}
      />
    </svg>
  );
}

// ─── Size Config ─────────────────────────────────────────────────────────────
const sizes = {
  xs:  { icon: 18, text: 'text-xs',      tagline: 'text-[9px]',  gap: 'gap-2' },
  sm:  { icon: 24, text: 'text-sm',      tagline: 'text-[10px]', gap: 'gap-2.5' },
  md:  { icon: 36, text: 'text-xl',      tagline: 'text-xs',     gap: 'gap-3' },
  lg:  { icon: 56, text: 'text-3xl',     tagline: 'text-sm',     gap: 'gap-4' },
  xl:  { icon: 72, text: 'text-4xl',     tagline: 'text-base',   gap: 'gap-5' },
};

// ─── Shared typography for consistent X gradient ─────────────────────────────
function RippleXWord({ sizeClass = 'text-sm', className = '' }) {
  return (
    <span className={`${sizeClass} font-semibold tracking-tight text-slate-900 dark:text-white leading-none ${className}`}>
      Ripple<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-cyan font-bold">X</span>
    </span>
  );
}

// ─── Main Logo Component — Horizontal ────────────────────────────────────────
export default function RippleXLogo({ size = 'sm', showTagline = false, className = '', variant = 'horizontal' }) {
  const s = sizes[size] || sizes.sm;

  const logomark = (
    <div className="relative flex items-center justify-center shrink-0">
      <RippleIcon size={s.icon} animated />
    </div>
  );

  const logotype = (
    <div className="flex flex-col">
      <RippleXWord sizeClass={s.text} />
      {showTagline && (
        <p className={`${s.tagline} text-slate-500 dark:text-slate-400 mt-1 leading-tight`}>
          AI-Powered Growth Forecasting
        </p>
      )}
    </div>
  );

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center gap-2 ${className}`}>
        {logomark}
        {logotype}
      </div>
    );
  }

  return (
    <div className={`flex items-center ${s.gap} ${className}`}>
      {logomark}
      {logotype}
    </div>
  );
}

// ─── Icon Only ───────────────────────────────────────────────────────────────
export function RippleXIcon({ size = 24, className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <RippleIcon size={size} animated />
    </div>
  );
}

// ─── Animated Icon with Glow (for hero/branding sections) ────────────────────
export function RippleXGlowIcon({ size = 72, className = '' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Soft radial glow behind icon */}
      <div
        className="absolute rounded-full"
        style={{
          width: size * 2.2,
          height: size * 2.2,
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(6,182,212,0.06) 40%, transparent 70%)',
        }}
      />
      <RippleIcon size={size} animated />
    </div>
  );
}

// ─── Badge (small chip for cards/sections) ───────────────────────────────────
export function RippleXBadge({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-brand-purple/10 border border-brand-purple/20 ${className}`}>
      <RippleIcon size={14} />
      <span className="text-[10px] font-semibold text-brand-purple uppercase tracking-wider">RippleX</span>
    </div>
  );
}

// ─── Watermark (footer / background use) ─────────────────────────────────────
export function RippleXWatermark({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 opacity-50 ${className}`}>
      <RippleIcon size={18} />
      <div className="text-[10px] text-slate-500">
        <span className="font-semibold">RippleX</span>
        <span className="text-slate-400 mx-1">·</span>
        <span className="text-slate-400">AI-Powered Growth Forecasting</span>
      </div>
    </div>
  );
}

// ─── Navbar Version (compact) ────────────────────────────────────────────────
export function RippleXNavLogo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <RippleIcon size={20} />
      <RippleXWord sizeClass="text-sm" />
    </div>
  );
}

// ─── Stacked Logo (icon above wordmark, centered) ────────────────────────────
export function RippleXStackedLogo({ size = 'md', showTagline = true, animated = false, className = '' }) {
  const s = sizes[size] || sizes.md;
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <RippleIcon size={s.icon} animated={animated} />
      <RippleXWord sizeClass={s.text} />
      {showTagline && (
        <p className={`${s.tagline} text-slate-500 dark:text-slate-400 mt-0.5 leading-tight text-center`}>
          AI-Powered Growth Forecasting
        </p>
      )}
    </div>
  );
}

// ─── Favicon SVG string (for <link rel="icon">) ──────────────────────────────
export function getFaviconSvg() {
  return `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6366F1"/>
        <stop offset="100%" stopColor="#06B6D4"/>
      </linearGradient>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0B1220"/>
        <stop offset="100%" stopColor="#141B2D"/>
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="8" fill="url(#bg)"/>
    <circle cx="16" cy="16" r="3.2" stroke="url(#fg)" stroke-width="1.4" opacity="0.85" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="6.4" stroke="url(#fg)" stroke-width="1.0" opacity="0.50" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="9.6" stroke="url(#fg)" stroke-width="0.7" opacity="0.25" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="0.9" fill="url(#fg)" opacity="0.95"/>
  </svg>`;
}