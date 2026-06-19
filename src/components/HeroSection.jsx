import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZap, FiChevronDown, FiClock, FiTrendingUp, FiCalendar, FiTarget } from 'react-icons/fi';

// ─── Categories with Icons ───────────────────────────────────────────────────
const categories = [
  { value: 'Reading',           icon: '📚', label: 'Reading' },
  { value: 'Coding',            icon: '💻', label: 'Coding' },
  { value: 'Fitness & Exercise', icon: '🏃', label: 'Exercise' },
  { value: 'Meditation',        icon: '🧘', label: 'Meditation' },
  { value: 'Writing',           icon: '✍️',  label: 'Writing' },
  { value: 'Learning Languages', icon: '🌎', label: 'Language Learning' },
  { value: 'Custom',            icon: '🎯', label: 'Custom' },
];

// ─── Animated Counter ────────────────────────────────────────────────────────
function AnimatedCounter({ value, suffix = '', label, icon: Icon }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const step = Math.max(1, Math.floor(value / 25));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, duration / (value / step || 1));
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div ref={ref} className="d-stat group cursor-default">
      {Icon && <Icon size={14} className="text-brand-purple/60 mb-1.5 mx-auto" />}
      <div className="d-stat-value">
        {count}{suffix}
      </div>
      <div className="d-stat-label">{label}</div>
    </div>
  );
}

// ─── Custom Dropdown ─────────────────────────────────────────────────────────
function CategoryDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = categories.find(c => c.value === value) || categories[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1.5 text-left">
        Category
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl
                   border border-slate-200/60 dark:border-slate-700/60
                   bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm
                   text-slate-900 dark:text-slate-100
                   focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple
                   transition-all duration-200 text-sm"
      >
        <span className="text-base">{selected.icon}</span>
        <span className="flex-1 text-left">{selected.label}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-slate-400">
          <FiChevronDown size={14} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute z-50 mt-1.5 w-full rounded-2xl
                       border border-slate-200/80 dark:border-slate-700/80
                       bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl
                       shadow-xl shadow-slate-900/10 dark:shadow-black/30 overflow-hidden"
          >
            <div className="py-1 max-h-64 overflow-y-auto">
              {categories.map((cat, i) => (
                <motion.button
                  key={cat.value}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02, duration: 0.12 }}
                  onClick={() => { onChange(cat.value); setOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-left transition-all duration-150
                    ${value === cat.value
                      ? 'bg-brand-purple/10 text-brand-purple font-medium'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                >
                  <span className="text-base">{cat.icon}</span>
                  <span>{cat.label}</span>
                  {value === cat.value && (
                    <motion.span layoutId="dropdown-check" className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-purple" />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Premium Slider ──────────────────────────────────────────────────────────
function TimeSlider({ value, onChange, min = 5, max = 180, step = 5 }) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="relative pt-3">
      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
        <span>Daily time</span>
        <span className="font-semibold text-brand-purple">{value} min/day</span>
      </div>

      <div className="relative h-8 mb-1">
        <motion.div
          animate={{ left: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="absolute -translate-x-1/2 top-0 px-3 py-1 rounded-xl text-xs font-semibold
                     bg-brand-purple text-white shadow-lg shadow-brand-purple/30
                     pointer-events-none flex items-center gap-1"
        >
          <FiClock size={10} /> {value}m
        </motion.div>
      </div>

      <div className="relative h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan"
          style={{ width: `${percent}%` }} layout transition={{ type: 'spring', stiffness: 200, damping: 20 }} />
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white dark:bg-slate-200
                     border-2 border-brand-purple shadow-lg shadow-brand-purple/20 pointer-events-none"
          style={{ left: `calc(${percent}% - 10px)` }}
          animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.3 }} />
      </div>

      <div className="flex justify-between text-[10px] text-slate-400 mt-1.5">
        <span>{min} min</span>
        <span>{max} min</span>
      </div>
    </div>
  );
}

// ─── Main Hero ───────────────────────────────────────────────────────────────
export default function HeroSection({ currentHabit, setCurrentHabit, dailyMinutes, setDailyMinutes, category, setCategory, onGenerate, onSave }) {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    onSave();
    await Promise.resolve(onGenerate());
    setTimeout(() => setLoading(false), 800);
  };

  const projectedHours = Math.round((dailyMinutes / 60) * 1825);
  const growthDimensions = 6;
  const transformAreas = 4;

  return (
    <section className="relative overflow-hidden pt-14 md:pt-20 pb-8">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, rgba(6,182,212,0.04) 30%, transparent 60%)' }}
      />

      <div className="relative max-w-4xl mx-auto text-center px-4 md:px-6">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight"
        >
          Forecast{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-cyan">The Person</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-cyan">You're Becoming</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed"
        >
          Discover how small daily actions compound into skills, opportunities, mindset shifts, and long-term personal transformation.
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 max-w-xl mx-auto"
        >
          <AnimatedCounter value={projectedHours} suffix="+" label="Projected Hours" icon={FiTrendingUp} />
          <AnimatedCounter value={5} suffix=" Years" label="Forecast Horizon" icon={FiCalendar} />
          <AnimatedCounter value={growthDimensions} label="Growth Dimensions" icon={FiTarget} />
          <AnimatedCounter value={transformAreas} label="Transformation Areas" icon={FiZap} />
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8"
        >
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500
                            bg-gradient-to-r from-brand-purple/20 via-brand-cyan/10 to-brand-purple/20 blur-lg" />

            <div className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl
                            border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 md:p-6
                            shadow-xl shadow-slate-900/5 dark:shadow-black/20 transition-all duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-1">
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1.5 text-left">
                    What habit are you building?
                  </label>
                  <input type="text" value={currentHabit}
                    onChange={(e) => setCurrentHabit(e.target.value)}
                    placeholder="e.g. Reading, Coding, Running"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60
                               bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-slate-900 dark:text-slate-100
                               placeholder:text-slate-400 dark:placeholder:text-slate-500
                               focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple
                               transition-all duration-200 text-sm" />
                </div>
                <div className="sm:col-span-1">
                  <CategoryDropdown value={category} onChange={setCategory} />
                </div>
              </div>

              <div className="mt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="text-left">
                    <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1.5">
                      Minutes invested daily
                    </label>
                    <input type="number" min="1" max="1440" value={dailyMinutes}
                      onChange={(e) => setDailyMinutes(Math.max(1, parseInt(e.target.value) || 0))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60
                                 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-slate-900 dark:text-slate-100
                                 focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple
                                 transition-all duration-200 text-sm" />
                  </div>
                  <div />
                </div>
              </div>

              <div className="mt-4">
                <TimeSlider value={dailyMinutes} onChange={setDailyMinutes} />
              </div>

              <motion.button
                onClick={handleGenerate} disabled={loading}
                whileHover={{ scale: 1.01, y: -2 }} whileTap={{ scale: 0.98 }}
                className="w-full mt-5 py-3 px-4 rounded-xl font-semibold text-white text-sm
                           bg-gradient-to-r from-brand-purple via-purple-500 to-brand-cyan
                           hover:shadow-xl hover:shadow-brand-purple/30 active:shadow-md
                           disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-none
                           transition-all duration-200 flex items-center justify-center gap-2.5
                           relative overflow-hidden group/btn"
              >
                <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full
                                transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                {loading ? (
                  <><motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> Generating...</>
                ) : (
                  <><FiZap size={16} className="text-white/90" /> Generate Forecast</>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}