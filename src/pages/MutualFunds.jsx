import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrendingUp, FiActivity, FiShield, FiCheckCircle, FiAward, FiInfo } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const questions = [
  {
    id: 1,
    q: "What is your primary investment goal?",
    options: [
      { text: "Capital Preservation (Safeguard current wealth)", score: 1 },
      { text: "Balanced Capital Growth (Moderate growth over time)", score: 3 },
      { text: "Aggressive Wealth Compounding (Maximize returns over decades)", score: 5 }
    ]
  },
  {
    id: 2,
    q: "If the stock market falls 20% tomorrow, how would you respond?",
    options: [
      { text: "Sell immediately to prevent further losses", score: 1 },
      { text: "Hold my portfolio and wait for market recovery", score: 3 },
      { text: "Invest more capital to buy cheap assets", score: 5 }
    ]
  },
  {
    id: 3,
    q: "What is your planned investment time horizon?",
    options: [
      { text: "Under 3 years (Short-term needs)", score: 1 },
      { text: "3 to 7 years (Medium-term milestones)", score: 3 },
      { text: "7+ years (Long-term compounding)", score: 5 }
    ]
  },
  {
    id: 4,
    q: "What percentage of your income can you comfortably save monthly?",
    options: [
      { text: "Under 15% (Tight margins)", score: 1 },
      { text: "15% to 35% (Comfortable saving cushions)", score: 3 },
      { text: "35%+ (Significant wealth accumulation power)", score: 5 }
    ]
  }
];

const directFunds = [
  { name: "Tejas Direct Bluechip Equity Fund", category: "Large Cap", returns: "14.2% CAGR", expense: "0.12%", regularExpense: "1.35%", risk: "Moderate-High", color: "#2563EB" },
  { name: "Tejas Direct Alpha Opportunities Fund", category: "Mid/Small Cap", returns: "18.6% CAGR", expense: "0.20%", regularExpense: "1.65%", risk: "Very High", color: "#38BDF8" },
  { name: "Tejas Active Debt Allocator Fund", category: "Short-term Debt", returns: "7.8% CAGR", expense: "0.08%", regularExpense: "0.85%", risk: "Low-Moderate", color: "#10B981" },
  { name: "Tejas Sovereign Gold Allocator", category: "Commodity ETF", returns: "9.5% CAGR", expense: "0.10%", regularExpense: "0.75%", risk: "Moderate", color: "#F43F5E" }
];

const MutualFunds = () => {
  const { formatINR, riskProfile, handleRiskAnswers, theme } = useFinance();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [profileResult, setProfileResult] = useState(null);

  const handleSelectOption = (qId, score) => {
    const nextAnswers = { ...answers, [qId]: score };
    setAnswers(nextAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Evaluate results
      let total = 0;
      Object.values(nextAnswers).forEach(s => total += s);
      
      let category = 'Moderate';
      let allocation = [];
      
      if (total <= 8) {
        category = 'Conservative';
        allocation = [
          { asset: "Debt Funds", weight: "55%" },
          { asset: "Large Cap Bluechip", weight: "25%" },
          { asset: "Gold ETFs", weight: "10%" },
          { asset: "Liquid Cash", weight: "10%" }
        ];
      } else if (total >= 16) {
        category = 'Aggressive';
        allocation = [
          { asset: "Mid/Small Cap Equity", weight: "50%" },
          { asset: "Large Cap Bluechip", weight: "35%" },
          { asset: "International ETFs", weight: "10%" },
          { asset: "Liquid Cash / Debt", weight: "5%" }
        ];
      } else {
        category = 'Moderate';
        allocation = [
          { asset: "Large Cap Bluechip", weight: "45%" },
          { asset: "Debt Funds", weight: "30%" },
          { asset: "Mid/Small Cap Equity", weight: "15%" },
          { asset: "Gold ETFs", weight: "10%" }
        ];
      }

      const result = { category, allocation, total };
      setProfileResult(result);
      handleRiskAnswers(nextAnswers); // sync global context
    }
  };

  const resetProfiler = () => {
    setCurrentStep(0);
    setAnswers({});
    setProfileResult(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-left relative z-10"
    >
      {/* Header Banner */}
      <div className="rounded-3xl glass-card p-8 md:p-12 mb-12 relative overflow-hidden shadow-md">
        <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-[#2563EB]/5 rounded-full blur-3xl"></div>
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8] flex items-center mb-3">
            <FiActivity className="mr-1.5" /> ZERO-COMMISSION DIRECT PORTFOLIOS
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display dark:text-white">
            Direct Mutual Funds
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed dark:text-slate-400 font-medium">
            Eliminate distributor kickbacks completely. Partner with Tejas Financial Services to invest directly in low-fee schemes structured precisely around your emotional and objective risk tolerance metrics.
          </p>
        </div>
      </div>

      {/* Main Grid: Left = Risk Profiler, Right = Funds Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
        
        {/* Column 1: Risk Profiler (Col-5) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="glass-card rounded-3xl p-6 md:p-8 relative overflow-hidden text-left h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-6 dark:border-slate-800">
                <FiShield className="text-[#FBBF24] h-5 w-5" />
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-display dark:text-white">Scientific Risk Profiler</h2>
              </div>

              <AnimatePresence mode="wait">
                {!profileResult ? (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Progress info */}
                    <span className="text-[10px] uppercase text-slate-400 tracking-wider font-semibold">Question {currentStep + 1} of {questions.length}</span>
                    <h3 className="text-sm font-bold text-slate-900 mt-2 mb-6 font-display dark:text-white leading-snug">
                      {questions[currentStep].q}
                    </h3>
                    
                    {/* Options List */}
                    <div className="space-y-3">
                      {questions[currentStep].options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          onClick={() => handleSelectOption(questions[currentStep].id, opt.score)}
                          className="w-full text-left p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-100 hover:border-[#2563EB] text-xs sm:text-sm text-slate-700 transition-all font-semibold leading-relaxed dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:border-[#38BDF8] cursor-pointer"
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6 flex-grow flex flex-col justify-between"
                  >
                    <div className="text-center py-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 text-[#10B981] mb-3 dark:bg-emerald-950/20 dark:border-emerald-900/35">
                        <FiCheckCircle className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 font-display dark:text-white">Profile Analysis Complete</h3>
                      <p className="text-xs text-slate-400 mt-1 font-medium">Calculated Category:</p>
                      <span className="inline-block mt-2 py-1.5 px-4 text-xs font-extrabold uppercase rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] dark:bg-slate-950 dark:border-white/10 dark:text-[#38BDF8]">
                        {profileResult.category} Risk Profile
                      </span>
                    </div>

                    {/* Allocation List */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest block mb-3 text-left font-bold">Ideal Asset Weight Allocations</span>
                      <div className="space-y-2.5">
                        {profileResult.allocation.map((item, index) => (
                          <div key={index} className="flex justify-between items-center text-xs pb-2 border-b border-slate-200 last:border-0 last:pb-0 dark:border-slate-800">
                            <span className="text-slate-600 font-semibold dark:text-slate-350">{item.asset}</span>
                            <span className="text-[#10B981] font-bold">{item.weight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-450 leading-relaxed text-left font-medium dark:text-slate-450">
                      Your direct portfolios will automatically track these calculated weight splits, locking in maximum compounding gains under SEBI regulatory oversight.
                    </p>

                    <button
                      onClick={resetProfiler}
                      className="w-full py-3 rounded-2xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer mt-4"
                    >
                      Reset Profiler & Retake Test
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Column 2: Funds Explorer (Col-7) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="glass-card rounded-3xl p-6 md:p-8 text-left flex flex-col justify-between h-full space-y-6">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-2 dark:border-slate-800">
              <FiTrendingUp className="text-[#2563EB] h-5 w-5 dark:text-[#38BDF8]" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-display dark:text-white">Tejas Direct Portfolios Catalog</h2>
            </div>

            {/* Funds List Grid */}
            <div className="space-y-4 flex-grow">
              {directFunds.map((fund, idx) => (
                <div 
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#2563EB]/40 transition-colors dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-[#38BDF8]/40"
                >
                  <div className="text-left">
                    <span 
                      className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-slate-200 dark:border-white/10"
                      style={{ color: fund.color, borderColor: `${fund.color}25` }}
                    >
                      {fund.category}
                    </span>
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 mt-2 font-display dark:text-white">{fund.name}</h3>
                    <div className="flex items-center space-x-4 mt-2 text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
                      <span>Expected Return: <span className="text-[#10B981] font-bold">{fund.returns}</span></span>
                      <span>Risk: <span className="text-slate-600 font-bold dark:text-slate-350">{fund.risk}</span></span>
                    </div>
                  </div>

                  {/* Expense Ratio display */}
                  <div className="flex items-center space-x-3.5 text-right bg-white p-2.5 rounded-xl border border-slate-250/60 sm:min-w-[150px] justify-between sm:justify-end dark:bg-slate-900/60 dark:border-white/5">
                    <div className="flex flex-col text-left sm:text-right">
                      <span className="text-[8px] text-slate-400 uppercase tracking-wider font-bold">Tejas Direct Expense</span>
                      <span className="text-xs font-bold text-[#10B981]">{fund.expense}</span>
                    </div>
                    <div className="border-l border-slate-200 h-6 mx-1 hidden sm:block dark:border-white/5" />
                    <div className="flex flex-col text-right">
                      <span className="text-[8px] text-slate-400 uppercase tracking-wider font-bold">Regular Plan Fee</span>
                      <span className="text-xs font-semibold text-rose-500 line-through">{fund.regularExpense}</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Advisory Note */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100/50 text-xs text-slate-600 leading-relaxed dark:bg-blue-950/20 dark:border-blue-900/30 dark:text-slate-350 mt-4">
              📝 <strong>Direct Mutual Fund Advantage:</strong> Direct plans bypass financial intermediaries. By saving up to <strong>1.5% annually</strong> in embedded commissions, a monthly SIP of ₹10,000 compounding over 25 years generates an extra <strong>₹32,00,000+</strong> in net worth directly credited to your ledger.
            </div>

          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default MutualFunds;
