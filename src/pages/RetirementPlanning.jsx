import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiActivity, FiShield, FiCheckCircle, FiChevronRight } from 'react-icons/fi';

const RetirementPlanning = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-left relative z-10"
    >
      {/* Header Banner */}
      <div className="rounded-3xl glass-card p-8 md:p-12 mb-12 relative overflow-hidden shadow-md">
        <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-[#8B5CF6]/5 rounded-full blur-3xl"></div>
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5CF6] flex items-center mb-3">
            <FiActivity className="mr-1.5" /> RETIREMENT ASSET ARCHITECTURE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display dark:text-white">
            Retirement Planning Blueprint
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed dark:text-slate-400 font-medium">
            Ensure your wealth lasts longer than your lifespan. Map out inflation-protected capital pools and secure direct systematic income lines post-retirement.
          </p>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 font-display mb-4 dark:text-white tracking-tight">The Inflation-Proof Retirement Paradigm</h2>
          <p className="text-xs sm:text-sm text-slate-650 leading-relaxed mb-4 dark:text-slate-400">
            Most Indian investors prepare for retirement under static assumptions, forgetting that standard inflation at 6.5% doubles the cost of living every 11 years. A monthly expense of ₹50,000 today becomes ₹1,60,000 in 20 years.
          </p>
          <p className="text-xs sm:text-sm text-slate-650 leading-relaxed mb-6 dark:text-slate-400">
            Tejas Financial Services specializes in constructing symmetric retirement structures. We map out your accumulation years using high-growth direct equity allocations, moving progressively into conservative liquid buckets as you approach your retirement year to insulate assets from sudden stock market corrections.
          </p>

          <Link
            to="/calculators"
            className="inline-flex items-center space-x-2 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#10B981] px-6 py-3.5 text-xs font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.2)] hover:shadow-lg transition-shadow cursor-pointer"
          >
            <span>Launch Retirement Planner Calculator</span>
            <FiChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Dynamic visual representation of retirement phases */}
        <div className="space-y-4">
          {[
            { phase: "PHASE 1", title: "The Accumulation Phase", desc: "For investors 25-50. Maximize allocations in direct high-alpha equity mutual funds. Absorb volatility for high long-term CAGR compounding.", color: "#2563EB" },
            { phase: "PHASE 2", title: "The Preservation Phase", desc: "For investors 50-60. Gradually transfer 3 to 5 years of expenses into highly secure liquid debt mutual funds, protecting them from market cycles.", color: "#38BDF8" },
            { phase: "PHASE 3", title: "The Systematic Withdrawal (SWP) Phase", desc: "For post-retirement. Automate a monthly Systematic Withdrawal Plan from debt buckets to provide direct cash flow, leaving equity buckets to beat inflation.", color: "#10B981" }
          ].map((item, index) => (
            <div key={index} className="glass-card rounded-2xl p-5 text-left relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: item.color }} />
              <span className="text-[10px] uppercase font-bold tracking-widest" style={{ color: item.color }}>{item.phase}</span>
              <h3 className="text-xs font-bold text-slate-900 font-display uppercase mt-1 mb-2 dark:text-white">{item.title}</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Checklist */}
      <div className="border-t border-slate-200/50 pt-16 mb-8 text-center max-w-4xl mx-auto dark:border-white/5">
        <h2 className="text-2xl font-extrabold font-display text-slate-900 mb-8 dark:text-white tracking-tight">The Tejas Retirement Checklist</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {[
            "Establish independent health cover to avoid loss of corporate benefits.",
            "Determine exact monthly expense values indexed for inflation multipliers.",
            "Consolidate Employee Provident Fund (EPF) and PPF tax exemption accounts.",
            "Create a 6-month liquid emergency reserve bucket.",
            "Set up systematic monthly rebalancing pipelines for active capital preservation.",
            "Draft proper wills and establish transparent nominee registrations."
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-3 text-xs text-slate-650 dark:text-slate-350">
              <FiCheckCircle className="text-[#10B981] h-4.5 w-4.5 flex-shrink-0" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default RetirementPlanning;
