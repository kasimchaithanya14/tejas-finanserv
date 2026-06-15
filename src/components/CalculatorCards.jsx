import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiSliders, FiDollarSign, FiPercent, FiCalendar, FiHome, FiTrendingUp } from 'react-icons/fi';

const allCalculators = [
  // SIP & Investment
  { id: 'sip', title: "SIP Calculator", desc: "Project the compounding returns of your monthly systematic investment plans.", category: "investment", icon: FiTrendingUp, path: "/calculators/sip" },
  { id: 'lumpsum', title: "Lumpsum Calculator", desc: "Calculate compound growth for one-time major investments over time.", category: "investment", icon: FiDollarSign, path: "/calculators/lumpsum" },
  { id: 'step-up-sip', title: "Step Up SIP", desc: "Map returns where you increase your monthly investment annually.", category: "investment", icon: FiTrendingUp, path: "/calculators/step-up-sip" },
  { id: 'compound-interest', title: "Compound Interest", desc: "Calculate compounding growth with daily, monthly, or annual intervals.", category: "investment", icon: FiPercent, path: "/calculators/compound-interest" },
  { id: 'wealth-growth', title: "Wealth Growth", desc: "Analyze how continuous compounding builds your net assets.", category: "investment", icon: FiDollarSign, path: "/calculators/wealth-growth" },
  
  // Loans & Debt
  { id: 'emi', title: "EMI Estimator", desc: "Compute monthly installments for standard amortized debt plans.", category: "loans", icon: FiCalendar, path: "/calculators/emi" },
  { id: 'home-loan', title: "Home Loan Calculator", desc: "Project interest schedules and tenures for purchasing property.", category: "loans", icon: FiHome, path: "/calculators/home-loan" },
  { id: 'car-loan', title: "Car Loan Calculator", desc: "Map standard monthly EMI schedules for purchasing a vehicle.", category: "loans", icon: FiCalendar, path: "/calculators/car-loan" },
  { id: 'personal-loan', title: "Personal Loan", desc: "Calculate amortization and total interest paid for unsecured debt.", category: "loans", icon: FiSliders, path: "/calculators/personal-loan" },
  
  // Goal Planners
  { id: 'goal', title: "Goal Planner", desc: "Determine exact monthly savings needed to fund arbitrary life goals.", category: "planning", icon: FiSliders, path: "/calculators/goal" },
  { id: 'education', title: "Education Planner", desc: "Map inflation-proof college pools for child education.", category: "planning", icon: FiCalendar, path: "/calculators/education" },
  { id: 'marriage', title: "Marriage Planner", desc: "Compute savings required to finance standard future family unions.", category: "planning", icon: FiSliders, path: "/calculators/marriage" },
  
  // Savings & Deposit
  { id: 'fd', title: "FD Calculator", desc: "Calculate guaranteed returns for bank fixed deposits in India.", category: "savings", icon: FiDollarSign, path: "/calculators/fd" },
  { id: 'rd', title: "RD Calculator", desc: "Project periodic returns for recurring bank deposit contracts.", category: "savings", icon: FiCalendar, path: "/calculators/rd" },
  { id: 'ppf', title: "PPF Calculator", desc: "Compute tax-free compounding under Public Provident Fund rules.", category: "savings", icon: FiPercent, path: "/calculators/ppf" },
  
  // Retirement & Tax
  { id: 'retirement', title: "Retirement Planner", desc: "Compute retirement corpus needed post-retirement accounting for life expectancy.", category: "retirement", icon: FiSliders, path: "/calculators/retirement" },
  { id: 'swp', title: "SWP Calculator", desc: "Model systematic withdrawals of capital assets post-retirement.", category: "retirement", icon: FiDollarSign, path: "/calculators/swp" },
  { id: 'epf', title: "EPF Calculator", desc: "Estimate Employee Provident Fund accumulations and interest.", category: "retirement", icon: FiPercent, path: "/calculators/epf" },
  { id: 'inflation', title: "Inflation Calculator", desc: "Track how purchasing power depreciates over time.", category: "retirement", icon: FiTrendingUp, path: "/calculators/inflation" },
  { id: 'tax-saving', title: "Tax Saving Planner", desc: "Compare tax schedules under new vs old Indian regimes.", category: "retirement", icon: FiSliders, path: "/calculators/tax-saving" }
];

const categories = [
  { id: 'all', label: 'All Utilities' },
  { id: 'investment', label: 'SIP & Investments' },
  { id: 'loans', label: 'Loans & Debt' },
  { id: 'planning', label: 'Goal Planners' },
  { id: 'savings', label: 'Savings & Deposits' },
  { id: 'retirement', label: 'Retirement & Tax' }
];

const CalculatorCards = () => {
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('all');

  const filtered = allCalculators.filter(calc => {
    const matchesSearch = calc.title.toLowerCase().includes(search.toLowerCase()) || 
                          calc.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCat === 'all' || calc.category === activeCat;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full">
      {/* Filtering Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-slate-900/40 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
        
        {/* Search */}
        <div className="relative flex-grow max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4.5 w-4.5" />
          <input
            type="text"
            placeholder="Search SIP, Home Loan, SWP, Tax saving..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 glass-input text-xs sm:text-sm font-medium"
          />
        </div>

        {/* Categories Scroller */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`py-2 px-3.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-all flex-shrink-0 ${
                activeCat === cat.id
                  ? 'bg-gradient-to-r from-[#00D4FF] to-[#00C853] text-slate-950 font-bold'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>

      {/* Grid Display */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((calc, idx) => {
            const Icon = calc.icon;
            return (
              <motion.div
                key={calc.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.3) }}
                whileHover={{ y: -3 }}
                className="glass-card flex flex-col p-5 rounded-2xl border border-white/5 bg-slate-900/35 relative overflow-hidden group"
              >
                {/* Visual Category Border */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00D4FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 border border-white/10 text-[#00D4FF] mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-sm font-bold text-white mb-2 font-display text-left">
                  {calc.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed text-left flex-grow mb-4">
                  {calc.desc}
                </p>

                <Link
                  to={calc.path}
                  className="flex items-center text-xs font-semibold text-[#00D4FF] hover:underline mt-auto text-left"
                >
                  <span>Launch Tool</span>
                  <span className="ml-1.5 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 glass-card rounded-2xl border border-white/5 bg-slate-900/10">
          <span className="text-sm text-slate-400">No calculators matching "{search}" in this category.</span>
        </div>
      )}
    </div>
  );
};

export default CalculatorCards;
export { allCalculators };
