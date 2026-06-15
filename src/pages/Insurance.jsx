import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiHeart, FiActivity, FiArrowRight, FiInfo } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const Insurance = () => {
  const { formatINR } = useFinance();
  const [annualIncome, setAnnualIncome] = useState(800000);
  const [existingLiabilities, setExistingLiabilities] = useState(1500000);
  const [ageGroup, setAgeGroup] = useState('young'); // 'young' (under 35), 'middle' (35-45), 'senior' (45-55)

  // Calculate Human Life Value (HLV) term requirement
  // Formula: (Annual Income * Age Multiplier) + Liabilities
  const ageMultiplier = ageGroup === 'young' ? 20 : ageGroup === 'middle' ? 15 : 10;
  const rawHLV = (annualIncome * ageMultiplier) + existingLiabilities;
  const recommendedCover = Math.max(0, rawHLV);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-left relative z-10"
    >
      {/* Header Banner */}
      <div className="rounded-3xl glass-card p-8 md:p-12 mb-12 relative overflow-hidden shadow-md">
        <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-[#F43F5E]/5 rounded-full blur-3xl"></div>
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F43F5E] flex items-center mb-3">
            <FiShield className="mr-1.5" /> LIABILITIES PROTECTION ARCHITECTURE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display dark:text-white">
            Insurance Protection Planning
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed dark:text-slate-400 font-medium">
            Protect your wealth compounding from unforeseen medical or mortality shockwaves. Learn to structure robust protection plans with zero distributor agent commissions.
          </p>
        </div>
      </div>

      {/* Grid: Left = HLV Estimator, Right = Term vs Health Strategy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
        
        {/* Column 1: HLV Estimator (Col-5) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="glass-card rounded-3xl p-6 md:p-8 text-left h-full flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-6 dark:border-slate-800">
                <FiShield className="text-[#F43F5E] h-5 w-5 animate-pulse" />
                <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-display dark:text-white">Human Life Value Cover Estimator</h2>
              </div>

              {/* Slider: Annual Income */}
              <div className="mb-6">
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Your Net Annual Income</span>
                  <span className="text-slate-900 font-bold dark:text-white">{formatINR(annualIncome)}</span>
                </div>
                <input
                  type="range"
                  min={200000}
                  max={10000000}
                  step={100000}
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#F43F5E]"
                />
              </div>

              {/* Slider: Liabilities */}
              <div className="mb-6">
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Existing Liabilities (Home/Car Loans)</span>
                  <span className="text-slate-900 font-bold dark:text-white">{formatINR(existingLiabilities)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20000000}
                  step={200000}
                  value={existingLiabilities}
                  onChange={(e) => setExistingLiabilities(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#FBBF24]"
                />
              </div>

              {/* Select Age multiplier */}
              <div className="mb-6 text-xs text-slate-650 dark:text-slate-350">
                <span className="block mb-2 font-bold">Select Your Age Group:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'young', label: 'Under 35 Yrs (20x)', desc: 'Young professional' },
                    { id: 'middle', label: '35 - 45 Yrs (15x)', desc: 'Middle-age family' },
                    { id: 'senior', label: '45 - 55 Yrs (10x)', desc: 'Pre-retirement' }
                  ].map((group) => (
                    <button
                      key={group.id}
                      onClick={() => setAgeGroup(group.id)}
                      className={`p-2.5 rounded-xl border text-center font-bold text-[10px] sm:text-xs transition-all cursor-pointer ${
                        ageGroup === group.id
                          ? 'bg-[#F43F5E]/10 border-[#F43F5E] text-[#F43F5E] dark:bg-[#F43F5E]/20'
                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 dark:bg-slate-950 dark:border-white/5 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <span>{group.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculated Result */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 mt-4 text-left relative overflow-hidden dark:border-white/5 dark:bg-slate-950/60">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#F43F5E]"></div>
              <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">Recommended Term Insurance Cover</span>
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900 block mt-1 dark:text-white">{formatINR(recommendedCover)}</span>
              <span className="text-[10px] text-[#F43F5E] font-semibold mt-1 block">Based on HLV multiplier index.</span>
            </div>

          </div>
        </div>

        {/* Column 2: Protection strategies (Col-7) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="glass-card rounded-3xl p-6 md:p-8 text-left h-full flex flex-col justify-between space-y-6">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-2 dark:border-slate-800">
              <FiHeart className="text-[#10B981] h-5 w-5" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-display dark:text-white">Symmetric Protection Framework</h2>
            </div>

            <div className="space-y-6">
              {/* Term Cover Rules */}
              <div className="flex items-start space-x-3.5 text-xs leading-relaxed text-slate-550 dark:text-slate-450">
                <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-700 flex-shrink-0 dark:bg-slate-950 dark:border-white/10 dark:text-slate-300">
                  🛡️
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display mb-1 dark:text-white">Term Insurance: Pure Risk Cover Only</h3>
                  <p className="font-semibold">
                    Avoid high-fee investment-linked plans like ULIPs or traditional endowment policies. They yield terrible returns (4-5%) and restrict capital. Instead, purchase a cheap pure term cover of at least 15x your annual income as simulated by the HLV calculator.
                  </p>
                </div>
              </div>

              {/* Health Cover Rules */}
              <div className="flex items-start space-x-3.5 text-xs leading-relaxed text-slate-550 dark:text-slate-450">
                <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-[#2563EB] flex-shrink-0 dark:bg-slate-950 dark:border-white/10 dark:text-[#38BDF8]">
                  🏥
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display mb-1 dark:text-white">Health Insurance: Base + Super Top-Up</h3>
                  <p className="font-semibold">
                    Corporate group health cover disappears when you switch jobs. Secure an independent personal health cover. We recommend a base plan of ₹5-10 Lakhs combined with a high-deductible Super Top-Up of ₹50-100 Lakhs, which drastically reduces annual premium costs.
                  </p>
                </div>
              </div>

              {/* Critical Illness Rider */}
              <div className="flex items-start space-x-3.5 text-xs leading-relaxed text-slate-550 dark:text-slate-450">
                <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-[#FBBF24] flex-shrink-0 dark:bg-slate-950 dark:border-white/10 dark:text-[#FBBF24]">
                  🎗️
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display mb-1 dark:text-white">Critical Illness & Accident Cover</h3>
                  <p className="font-semibold">
                    Ensure your base policies include riders for critical illnesses (lump sum payout on diagnosis) and personal accident covers (income substitution during permanent or temporary disability).
                  </p>
                </div>
              </div>
            </div>

            {/* CTA action */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <a 
                href="/contact" 
                className="inline-flex items-center space-x-2 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#10B981] py-3.5 px-6 text-xs font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.2)] hover:shadow-lg transition-shadow cursor-pointer"
              >
                <span>Request Custom Protection Blueprint</span>
                <FiArrowRight className="h-4 w-4" />
              </a>
            </div>

        </div>
      </div>
    </div>

      {/* Available Policy Term Configurations & Costs */}
      <div className="rounded-3xl glass-card p-6 md:p-8 mb-12 relative overflow-hidden shadow-md text-left mt-12">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-6 dark:border-slate-800">
          <FiShield className="text-[#F43F5E] h-5 w-5" />
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-display dark:text-white">Available Policy Term Configurations & Estimated Costs</h2>
        </div>

        <p className="text-xs text-slate-500 mb-6 dark:text-slate-400 font-medium">
          Choose a policy term that matches your financial milestone timeline. Costs are dynamically simulated based on your calculated sum assured of <strong>{formatINR(recommendedCover)}</strong> and age group.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { termYears: 10, factor: 0.8, name: "10-Year Term Plan" },
            { termYears: 15, factor: 0.9, name: "15-Year Term Plan" },
            { termYears: 20, factor: 1.0, name: "20-Year Term Plan" },
            { termYears: 25, factor: 1.1, name: "25-Year Term Plan" },
            { termYears: 30, factor: 1.2, name: "30-Year Term Plan" }
          ].map((plan) => {
            const baseRate = ageGroup === 'young' ? 0.55 : ageGroup === 'middle' ? 1.00 : 2.20;
            const monthlyPremium = Math.max(150, Math.round((recommendedCover / 100000) * baseRate * plan.factor));
            const annualPremium = monthlyPremium * 12;

            return (
              <div 
                key={plan.termYears}
                className="relative rounded-2xl border border-slate-250 bg-slate-50/40 p-5 flex flex-col justify-between hover:border-[#F43F5E] transition-all hover:bg-white dark:border-white/5 dark:bg-slate-950/40 dark:hover:bg-slate-900/60"
              >
                <div>
                  <span className="text-[10px] font-bold text-[#F43F5E] bg-[#F43F5E]/10 dark:bg-[#F43F5E]/20 px-2.5 py-0.5 rounded-full inline-block mb-3">
                    {plan.termYears} Years Term
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-4">
                    Full protective coverage until age {ageGroup === 'young' ? 30 + plan.termYears : ageGroup === 'middle' ? 40 + plan.termYears : 50 + plan.termYears}.
                  </p>
                </div>

                <div className="border-t border-slate-200/50 pt-3 dark:border-white/5">
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">Policy Cost</span>
                  <span className="text-base font-extrabold text-[#10B981] block mt-0.5">
                    {formatINR(monthlyPremium)} <span className="text-[10px] font-normal text-slate-500">/ mo</span>
                  </span>
                  <span className="text-[9px] text-slate-405 dark:text-slate-400 block mt-0.5">
                    Annualized: {formatINR(annualPremium)} / yr
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default Insurance;
