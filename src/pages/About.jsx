import React from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiTrendingUp, FiTarget, FiHeart } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const About = () => {
  const { formatINR } = useFinance();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-left relative z-10"
    >
      {/* Banner Philosophy Card */}
      <div className="rounded-3xl glass-card p-8 md:p-12 mb-12 text-center max-w-4xl mx-auto shadow-md">
        <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">
          OUR PHILOSOPHY
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mt-3 font-display dark:text-white tracking-tight">
          Guiding Wealth with Fiduciary Honesty
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed max-w-2xl mx-auto dark:text-slate-400 font-medium">
          We established Tejas Financial Services with a single mandate: to eliminate the opaque distributor commissions that compromise the returns of hard-working Indian investors.
        </p>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 font-display mb-4 dark:text-white tracking-tight">
            The Direct-Plan Revolution
          </h2>
          <p className="text-xs sm:text-sm text-slate-650 leading-relaxed mb-4 dark:text-slate-400">
            For decades, retail investors in India were offered "Regular" mutual funds, where up to 1.5% of their total wealth was routed annually as hidden broker commissions. By creating direct portfolios, Tejas empowers you to invest directly with the asset management companies, compounding that fee into your own net worth.
          </p>
          <p className="text-xs sm:text-sm text-slate-650 leading-relaxed dark:text-slate-400">
            Every advisor at Tejas is bound by a strict fiduciary obligation. We do not sell insurance policies for fat upfront fees, nor do we push thematic stocks. Our recommendations are entirely research-driven and fee-only.
          </p>
        </div>

        {/* Dynamic visual representation of core values */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: "Pure Fiduciary Duty", desc: "Your interest is our only objective. Zero commissions.", icon: FiShield, color: "#2563EB" },
            { title: "Research-Driven", desc: "Decisions backed by empirical market data and risk grids.", icon: FiTrendingUp, color: "#38BDF8" },
            { title: "Milestone Focused", desc: "Tying actual portfolio weights to precise life goals.", icon: FiTarget, color: "#10B981" },
            { title: "Client Loving", desc: "Fostering multi-generational wealth trust.", icon: FiHeart, color: "#F43F5E" }
          ].map((item, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-5 text-left">
              <div 
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 mb-3 dark:bg-slate-950 dark:border-white/10"
                style={{ color: item.color }}
              >
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 font-display uppercase dark:text-white">
                {item.title}
              </h3>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Advisory Workflow */}
      <div className="border-t border-slate-200/50 pt-16 mb-8 text-center dark:border-white/5">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mb-12 dark:text-white tracking-tight">
          The Wealth Journey Flow
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          {[
            { step: "01", title: "Risk Profiling", desc: "Calibrate your exact capacity for volatility using scientific questionnaires." },
            { step: "02", title: "Goal Mapping", desc: "Translate life milestones (home, college) into exact inflation-proof values." },
            { step: "03", title: "Direct Allocation", desc: "Construct low-fee, high-efficiency mutual fund and debt portfolios." },
            { step: "04", title: "Quarterly Audit", desc: "Automated rebalancing to lock in gains and mitigate high-risk drawdowns." }
          ].map((item, index) => (
            <div key={index} className="glass-card rounded-2xl p-6 relative">
              <span className="text-3xl font-extrabold text-slate-300 font-display block mb-3 dark:text-slate-700/30">
                {item.step}
              </span>
              <h3 className="text-xs font-bold text-slate-900 font-display uppercase mb-2 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-slate-550 leading-relaxed dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default About;
