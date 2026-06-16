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
import RippleXLogo, { RippleXBadge, RippleXWatermark } from '../components/RippleXLogo';
import Footer from '../components/Footer';
import { calculateCompoundingHours, getGrowthStage } from '../utils/calculations';
import { exportComponentAsImage } from '../utils/exportImage';
import { FiDownload } from 'react-icons/fi';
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
    const record = {
      id: Date.now().toString(),
      name: currentHabit,
      minutes: dailyMinutes,
      category: category
    };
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
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative overflow-hidden">
      <FloatingParticles />

      {/* Navigation */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <RippleXLogo size="sm" showTagline />
          <div className="flex items-center gap-2">
            {currentHabit && (
              <button
                onClick={() => exportComponentAsImage('forecast-content', `ripplex-${currentHabit.replace(/\s+/g, '-').toLowerCase()}`)}
                className="btn-ghost text-xs"
                title="Export as image"
              >
                <FiDownload size={14} />
              </button>
            )}
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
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

        {/* Empty State - when no habit entered */}
        {!currentHabit && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-lg mx-auto mt-12 text-center"
          >
            <RippleXLogo size="lg" className="mb-6" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
              Start Your Growth Journey
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Enter a habit and discover how small daily actions can transform your future.
            </p>
          </motion.div>
        )}

        {/* Results Section */}
        {currentHabit && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <InsightCards />
              <div className="card p-5">
                <SavedHabits
                  habits={savedHabits}
                  onSelect={handleSelectPastConfig}
                  onDelete={handleDeletePastConfig}
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-8 space-y-8">
              <div id="forecast-content" className="space-y-8">
                {/* RippleX Badge */}
                <div className="flex items-center gap-3">
                  <RippleXBadge />
                  <span className="text-xs text-slate-400">AI Forecast</span>
                </div>

                {/* Summary row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <GrowthVisualization stageInfo={stageInfo} stats={computedStats} />
                  <div className="card p-6">
                    <div className="label mb-1">Habit Summary</div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 capitalize">{currentHabit}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {dailyMinutes} minutes every day
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        At 5 years, this compounds to{' '}
                        <span className="text-brand-purple font-semibold">{computedStats.fiveYear} hours</span> of focused practice.
                      </div>
                    </div>
                  </div>
                </div>

                <StatisticsSection stats={computedStats} dailyMinutes={dailyMinutes} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CompoundLineChart stats={computedStats} />
                  <RadialProgress stats={computedStats} />
                </div>

                {/* Timeline */}
                <div>
                  <div className="section-title">Growth Timeline</div>
                  <Timeline category={category} habitName={currentHabit} />
                </div>

                {/* Life Impact */}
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

                {/* DNA + Identity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <HabitDNA category={category} habitName={currentHabit} aiReport={aiReport} />
                  <IdentityMap category={category} habitName={currentHabit} aiReport={aiReport} />
                </div>

                {/* Future You */}
                <FutureYouCard
                  category={category}
                  habitName={currentHabit}
                  dailyMinutes={dailyMinutes}
                  aiReport={aiReport}
                  aiLoading={aiLoading}
                  onGenerate={handleGenerateAI}
                />

              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}