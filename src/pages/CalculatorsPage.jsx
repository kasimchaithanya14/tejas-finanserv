import React from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiHelpCircle } from 'react-icons/fi';
import CalculatorCards from '../components/CalculatorCards';

const CalculatorsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-left relative z-10"
    >
      {/* Header Banner */}
      <div className="rounded-3xl glass-card p-8 md:p-12 mb-12 relative overflow-hidden shadow-md">
        {/* Glow decoration */}
        <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-[#2563EB]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-52 h-52 bg-[#10B981]/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8] flex items-center mb-3">
            <FiActivity className="mr-1.5 animate-pulse" /> SCIENTIFIC WEALTH ARCHITECT
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display dark:text-white">
            Interactive Planners Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed dark:text-slate-400 font-medium">
            Direct compounding calculators constructed with accurate Indian regulatory frameworks. Easily calibrate your monthly SIPs, loan amortizations, EPF/PPF compounding, and inflation indexing in real-time.
          </p>
        </div>
      </div>

      {/* Main Grid listing all 20 calculators */}
      <div className="mb-16">
        <div className="flex items-center space-x-2 mb-6">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-display dark:text-white">Available Planners Catalog (20)</h2>
          <span className="h-[1px] bg-slate-200 dark:bg-white/10 flex-grow" />
        </div>
        <CalculatorCards />
      </div>

      {/* Amortization and Inflation Guide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display mb-3 dark:text-white">
            💡 Understanding Inflation Indexing
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400 font-medium">
            Traditional calculators ignore that money loses purchasing power over time. Our advanced planners (e.g. Retirement Planner, Goal and Education Planner) incorporate dynamic inflation sliders (averaging 6-7% in India) to show you the actual future cost of milestones so you never under-invest.
          </p>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-xs font-bold text-[#10B981] uppercase tracking-wider font-display mb-3">
            🛡️ Why Zero-Commission Direct Calculations?
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400 font-medium">
            By avoiding Regular mutual fund plans that deduct continuous distributor commissions (often up to 1.5% annually), your capital gains compound directly. Over 20 years, direct plan compounding can earn you up to <span className="text-slate-900 font-extrabold dark:text-white">25-30% extra net worth</span> as shown by our Wealth Growth trackers.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CalculatorsPage;
