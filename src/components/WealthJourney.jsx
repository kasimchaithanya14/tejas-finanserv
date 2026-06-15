import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTarget, FiActivity, FiTrendingUp, FiShield, FiChevronRight } from 'react-icons/fi';

const steps = [
  {
    id: 1,
    title: "1. Set Clear Goals",
    icon: FiTarget,
    subtitle: "Identify your financial milestones",
    desc: "Calculate the exact future costs of your life milestones (dream home, children education, or retirement nest eggs) adjusted fully for real-world inflation indexes.",
    color: "#2563EB"
  },
  {
    id: 2,
    title: "2. Plan Investments",
    icon: FiTrendingUp,
    subtitle: "Symmetric asset compounding",
    desc: "Map your target monthly savings to low-expense direct mutual funds and debt instruments designed specifically to fit your emotional and financial risk profile.",
    color: "#38BDF8"
  },
  {
    id: 3,
    title: "3. Track Progress",
    icon: FiActivity,
    subtitle: "Transparent digital dashboard",
    desc: "Review your portfolio rebalancing periods, watch compound interest accrue, and monitor net worth progress in real-time under certified fiduciary advice.",
    color: "#10B981"
  },
  {
    id: 4,
    title: "4. Financial Freedom",
    icon: FiShield,
    subtitle: "Systematic monthly income",
    desc: "Harvest capital gains safely. Setup tax-efficient Systematic Withdrawal Plans (SWP) post-retirement to provide lifetime monthly salaries, leaving equity reserves to grow.",
    color: "#FBBF24"
  }
];

const WealthJourney = () => {
  const [activeStep, setActiveStep] = useState(1);
  const activeData = steps.find(s => s.id === activeStep);

  return (
    <section className="relative z-10 py-20 bg-slate-900/5 dark:bg-slate-950/10 border-y border-slate-200/50 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">THE SYSTEM</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-display text-slate-900 dark:text-white">Your Wealth Journey Roadmap</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Wealth building isn't random. Follow our structured, 4-step fiduciary framework to plan, invest, rebalance, and safely harvest your compounding milestones.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Step selector cards (Col-5) */}
          <div className="lg:col-span-5 flex flex-col space-y-4 text-left">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`w-full flex items-center p-5 rounded-2xl border transition-all text-left relative overflow-hidden group ${
                    isActive 
                      ? 'bg-white border-[#2563EB]/20 shadow-[0_4px_20px_rgba(37,99,235,0.06)] dark:bg-slate-900 dark:border-[#38BDF8]/20' 
                      : 'bg-transparent border-transparent hover:border-slate-200 dark:hover:border-white/5'
                  }`}
                >
                  <div 
                    className={`h-11 w-11 flex items-center justify-center rounded-xl mr-4 border transition-colors ${
                      isActive ? 'bg-slate-50 text-white border-white/10' : 'bg-white text-slate-400 border-slate-200/50 dark:bg-slate-950 dark:border-white/5'
                    }`}
                    style={isActive ? { color: step.color, borderColor: `${step.color}25` } : {}}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-grow">
                    <span className={`text-xs uppercase font-bold tracking-wider ${isActive ? 'text-[#2563EB] dark:text-[#38BDF8]' : 'text-slate-400'}`}>
                      Step {step.id}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display mt-0.5">{step.title.replace(/^\d+\.\s+/, '')}</h3>
                  </div>
                  <FiChevronRight className={`h-5 w-5 text-slate-400 transition-transform ${isActive ? 'translate-x-1 text-[#2563EB] dark:text-[#38BDF8]' : ''}`} />
                </button>
              );
            })}
          </div>

          {/* Right Side: Detailed expanded details panel (Col-7) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-3xl border border-slate-200/80 p-6 md:p-10 text-left bg-white/70 dark:border-white/5 dark:bg-slate-900/40 relative overflow-hidden"
              >
                <div 
                  className="absolute top-0 right-0 w-24 h-24 opacity-[0.03] pointer-events-none blur-xl rounded-full"
                  style={{ backgroundColor: activeData?.color }}
                ></div>

                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border" style={{ color: activeData?.color, borderColor: `${activeData?.color}25` }}>
                  {activeData?.subtitle}
                </span>

                <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-6 mb-4">
                  {activeData?.title}
                </h3>
                
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {activeData?.desc}
                </p>

                {/* Simulated Graphic representation inside timeline step */}
                <div className="rounded-2xl border border-slate-200/50 bg-slate-50/80 dark:border-white/5 dark:bg-slate-950 p-5 mt-4">
                  {activeStep === 1 && (
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between items-center text-slate-500">
                        <span>Milestone Cost today:</span>
                        <span className="font-bold text-slate-950 dark:text-white">₹50 Lakhs</span>
                      </div>
                      <div className="flex justify-between items-center text-rose-500 font-semibold pt-1 border-t border-slate-200/30">
                        <span>Cost in 12 years (6.5% inflation):</span>
                        <span className="font-bold">₹1.06 Crores</span>
                      </div>
                      <p className="text-[10px] text-slate-400 italic">💡 Compounding gaps must be solved with indexed savings.</p>
                    </div>
                  )}
                  {activeStep === 2 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Low-Fee Direct Portfolio expected yield:</span>
                        <span className="font-bold text-[#10B981]">12.5% CAGR</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#2563EB] to-[#10B981] w-[85%]" />
                      </div>
                      <div className="flex justify-between text-xs text-slate-500 pt-2">
                        <span>Regular Bank Distributor expected yield:</span>
                        <span className="font-bold text-rose-400">11.0% CAGR (Broker Commissions)</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div className="h-full bg-rose-400 w-[60%]" />
                      </div>
                    </div>
                  )}
                  {activeStep === 3 && (
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "Net Worth", val: "₹13.4L", color: "#2563EB" },
                        { label: "CAGR Returns", val: "14.8%", color: "#10B981" },
                        { label: "Rebalanced", val: "Yes", color: "#FBBF24" }
                      ].map((item, index) => (
                        <div key={index} className="flex flex-col p-2.5 rounded-xl border border-slate-200/40 bg-white dark:border-white/5 dark:bg-slate-900 text-left">
                          <span className="text-[8px] text-slate-400 uppercase tracking-wider">{item.label}</span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white mt-1" style={{ color: item.color }}>{item.val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {activeStep === 4 && (
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between text-slate-500">
                        <span>Target Corpus:</span>
                        <span className="font-semibold text-slate-900 dark:text-white">₹3.5 Crores</span>
                      </div>
                      <div className="flex justify-between text-[#10B981] font-semibold pt-1 border-t border-slate-200/30">
                        <span>Monthly SWP Payout (Sustainable):</span>
                        <span className="font-bold">₹1.8 Lakhs / Month</span>
                      </div>
                      <p className="text-[10px] text-slate-400">✅ Fiduciary SWP withdrawals lock in gains tax-efficiently.</p>
                    </div>
                  )}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default WealthJourney;
