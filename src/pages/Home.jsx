import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import StatisticsSection from '../components/StatisticsSection';
import GrowthVisualization from '../components/GrowthVisualization';
import Timeline from '../components/Timeline';
import InsightCards from '../components/InsightCards';
import HabitDNA from '../components/HabitDNA';
import IdentityMap from '../components/IdentityMap';
import SavedHabits from '../components/SavedHabits';
import ThemeToggle from '../components/ThemeToggle';
import FloatingParticles from '../components/FloatingParticles';
import BrandingSection from '../components/BrandingSection';
import { RippleXNavLogo } from '../components/RippleXLogo';
import Footer from '../components/Footer';
import { calculateCompoundingHours, getGrowthStage } from '../utils/calculations';
import { exportComponentAsImage } from '../utils/exportImage';
import { FiDownload, FiRefreshCw, FiZap } from 'react-icons/fi';
import CompoundLineChart from '../components/CompoundLineChart';
import RadialProgress from '../components/RadialProgress';
import LifeImpactAnalysis from '../components/LifeImpactAnalysis';
import FutureYouCard from '../components/FutureYouCard';
import { generateAIReport } from '../utils/geminiService';

export default function Home({ theme, setTheme, savedHabits, setSavedHabits }) {
  const [currentHabit, setCurrentHabit] = React.useState("");
  const [dailyMinutes, setDailyMinutes] = React.useState(30);
  const [category, setCategory] = React.useState("Reading");

  const computedStats = calculateCompoundingHours(dailyMinutes);
  const stageInfo = getGrowthStage(computedStats.fiveYear);

  const [aiReport, setAiReport] = React.useState(null);
  const [aiLoading, setAiLoading] = React.useState(false);
  const [aiError, setAiError] = React.useState(null);

  const handleGenerateAI = React.useCallback(async () => {
    setAiLoading(true);
    setAiError(null);
    setAiReport(null);
    try {
      const result = await generateAIReport(currentHabit, dailyMinutes, category);
      setAiReport(result);
    } catch (err) {
      setAiError(err.message || 'Failed to generate report. Please try again.');
    } finally {
      setAiLoading(false);
    }
  }, [currentHabit, dailyMinutes, category]);

  const handleSaveConfig = () => {
    const record = { id: Date.now().toString(), name: currentHabit, minutes: dailyMinutes, category };
    setSavedHabits([record, ...savedHabits]);
  };

  const handleSelectPastConfig = (cfg) => {
    setCurrentHabit(cfg.name);
    setDailyMinutes(cfg.minutes);
    setCategory(cfg.category);
  };

  const handleDeletePastConfig = (id) => {
    setSavedHabits(savedHabits.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <FloatingParticles />

      {/* Navbar */}
      <nav className="sticky top-0 z-30 border-b border-slate-200/60 dark:border-slate-800/60 
                      bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <RippleXNavLogo />
          <div className="flex items-center gap-2">
            {currentHabit && (
              <button
                onClick={() => exportComponentAsImage('forecast-content', `ripplex-${currentHabit.replace(/\s+/g, '-').toLowerCase()}`)}
                className="d-btn-ghost"
                title="Export as image"
              >
                <FiDownload size={14} />
              </button>
            )}
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <HeroSection
          currentHabit={currentHabit}
          setCurrentHabit={setCurrentHabit}
          dailyMinutes={dailyMinutes}
          setDailyMinutes={setDailyMinutes}
          category={category}
          setCategory={setCategory}
          onSave={handleSaveConfig}
          onGenerate={handleGenerateAI}
        />

        {!currentHabit && <BrandingSection />}

        {/* ─── DASHBOARD ───────────────────────────────────────── */}
        {currentHabit && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              <InsightCards />
              <div className="d-card-secondary">
                <SavedHabits
                  habits={savedHabits}
                  onSelect={handleSelectPastConfig}
                  onDelete={handleDeletePastConfig}
                />
              </div>
            </aside>

            {/* Main */}
            <div className="lg:col-span-8">
              <div id="forecast-content" className="space-y-10">

                {/* 1. Forecast Hero */}
                <div className="d-section">
                  <div className="d-section-header">
                    <div className="d-label">AI Forecast</div>
                    <div className="d-title">Your Growth Prediction</div>
                    <div className="d-sub">A clear view of where your habit will take you</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <GrowthVisualization stageInfo={stageInfo} stats={computedStats} />
                    <div className="d-card-primary">
                      <div className="d-label mb-1">Habit Summary</div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 capitalize">{currentHabit}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">{dailyMinutes} min/day</p>
                      <div className="mt-5 pt-5 border-t border-slate-200/60 dark:border-slate-700/60">
                        <div className="d-stat-value text-brand-purple">{computedStats.fiveYear}h</div>
                        <div className="d-stat-label">total hours over 5 years</div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                          At this pace, you'll build deep expertise. Consistency is your superpower.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Charts */}
                <div className="d-section">
                  <div className="d-section-header">
                    <div className="d-label">Visualization</div>
                    <div className="d-title">Your Growth Path</div>
                    <div className="d-sub">Small daily actions compound into massive results</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <CompoundLineChart stats={computedStats} />
                    <RadialProgress stats={computedStats} />
                  </div>
                  <p className="text-xs text-slate-400 text-center mt-3 italic">
                    Your growth accelerates over time — consistency creates the curve.
                  </p>
                </div>

                {/* 3. Stats */}
                <div className="d-section">
                  <div className="d-section-header">
                    <div className="d-label">Metrics</div>
                    <div className="d-title">Time Investment</div>
                    <div className="d-sub">Every minute adds up across every timeframe</div>
                  </div>
                  <StatisticsSection stats={computedStats} dailyMinutes={dailyMinutes} />
                </div>

                {/* 4. DNA + Identity */}
                <div className="d-section">
                  <div className="d-section-header">
                    <div className="d-label">Profile</div>
                    <div className="d-title">Traits & Transformation</div>
                    <div className="d-sub">See how this habit shapes who you become</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <HabitDNA category={category} habitName={currentHabit} aiReport={aiReport} />
                    <IdentityMap category={category} habitName={currentHabit} aiReport={aiReport} />
                  </div>
                </div>

                {/* 5. Timeline */}
                <div className="d-section">
                  <div className="d-section-header">
                    <div className="d-label">Milestones</div>
                    <div className="d-title">Your Journey</div>
                    <div className="d-sub">Key stages from beginner to mastery</div>
                  </div>
                  <Timeline category={category} habitName={currentHabit} />
                </div>

                {/* 6. AI Reports */}
                <LifeImpactAnalysis
                  category={category}
                  habitName={currentHabit}
                  stats={computedStats}
                  dailyMinutes={dailyMinutes}
                  aiReport={aiReport}
                  aiLoading={aiLoading}
                  aiError={aiError}
                  onGenerate={handleGenerateAI}
                />

                <FutureYouCard
                  category={category}
                  habitName={currentHabit}
                  dailyMinutes={dailyMinutes}
                  aiReport={aiReport}
                  aiLoading={aiLoading}
                  onGenerate={handleGenerateAI}
                />

                {/* 7. Reflective CTA */}
                <div className="text-center py-10 border-t border-slate-200/60 dark:border-slate-700/60">
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed mb-6"
                  >
                    "Would you stay consistent for 5 years if you could become this version of yourself?"
                  </motion.p>
                  <motion.button
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onClick={handleGenerateAI}
                    disabled={aiLoading}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="d-btn-primary px-8 py-3"
                  >
                    {aiLoading ? (
                      <><FiRefreshCw className="animate-spin" size={16} /> Generating...</>
                    ) : (
                      <><FiZap size={16} /> Start Another Forecast</>
                    )}
                  </motion.button>
                </div>

              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}