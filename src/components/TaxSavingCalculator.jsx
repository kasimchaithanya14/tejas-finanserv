import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { FiSliders, FiArrowLeft, FiActivity } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const TaxSavingCalculator = () => {
  const { formatINR } = useFinance();
  const [grossIncome, setGrossIncome] = useState(1200000);
  const [deduction80C, setDeduction80C] = useState(150000); // Max 1.5 Lakhs
  const [deduction80D, setDeduction80D] = useState(25000);  // Max 25k (parents add more, keep basic)

  // Math: Old Regime Tax
  const calculateOldTax = () => {
    const standardDeduction = 50000;
    const totalDeductions = standardDeduction + Number(deduction80C) + Number(deduction80D);
    const taxableIncome = Math.max(0, grossIncome - totalDeductions);

    // Standard old slabs (exemption up to 2.5L)
    let tax = 0;
    if (taxableIncome <= 250000) {
      tax = 0;
    } else if (taxableIncome <= 500000) {
      tax = (taxableIncome - 250000) * 0.05;
    } else if (taxableIncome <= 1000000) {
      tax = (500000 - 250000) * 0.05 + (taxableIncome - 500000) * 0.20;
    } else {
      tax = (500000 - 250000) * 0.05 + (1000000 - 500000) * 0.20 + (taxableIncome - 1000000) * 0.30;
    }

    // 87A rebate for income under 5L
    if (taxableIncome <= 500000) {
      tax = 0;
    }

    // Add 4% health & education cess
    const finalTax = tax * 1.04;
    return finalTax;
  };

  // Math: New Regime Tax (incorporating Union Budget updates)
  const calculateNewTax = () => {
    const standardDeduction = 75000;
    const taxableIncome = Math.max(0, grossIncome - standardDeduction);

    // Slabs:
    // Up to 3L: Nil
    // 3L to 7L: 5%
    // 7L to 10L: 10%
    // 10L to 12L: 15%
    // 12L to 15L: 20%
    // 15L+: 30%
    let tax = 0;

    if (taxableIncome <= 300000) {
      tax = 0;
    } else if (taxableIncome <= 700000) {
      tax = (taxableIncome - 300000) * 0.05;
    } else if (taxableIncome <= 1000000) {
      tax = (700000 - 300000) * 0.05 + (taxableIncome - 700000) * 0.10;
    } else if (taxableIncome <= 1200000) {
      tax = (700000 - 300000) * 0.05 + (1000000 - 700000) * 0.10 + (taxableIncome - 1000000) * 0.15;
    } else if (taxableIncome <= 1500000) {
      tax = (700000 - 300000) * 0.05 + (1000000 - 700000) * 0.10 + (1200000 - 1000000) * 0.15 + (taxableIncome - 1200000) * 0.20;
    } else {
      tax = (700000 - 300000) * 0.05 + (1000000 - 700000) * 0.10 + (1200000 - 1000000) * 0.15 + (1500000 - 1200000) * 0.20 + (taxableIncome - 1500000) * 0.30;
    }

    // 87A rebate under new regime: if net taxable income is <= 7,00,000, tax is Nil
    if (taxableIncome <= 700000) {
      tax = 0;
    }

    const finalTax = tax * 1.04;
    return finalTax;
  };

  const oldTaxVal = calculateOldTax();
  const newTaxVal = calculateNewTax();
  const optimalRegime = oldTaxVal < newTaxVal ? 'Old Tax Regime' : 'New Tax Regime';
  const taxSavings = Math.abs(oldTaxVal - newTaxVal);

  const barData = [
    { name: 'Old Tax Scheme', Tax: Math.round(oldTaxVal) },
    { name: 'New Tax Scheme', Tax: Math.round(newTaxVal) }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-left relative z-10">
      
      {/* Back button */}
      <Link to="/calculators" className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white mb-6">
        <FiArrowLeft className="h-4 w-4" />
        <span>Back to Calculators Hub</span>
      </Link>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Column: Sliders */}
        <div className="w-full lg:w-5/12 glass-card rounded-3xl border border-white/10 p-6 md:p-8 bg-slate-900/30 text-left space-y-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-950 border border-white/10 text-[#00C853]">
              <FiSliders className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Tax Saving Planner</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Old vs New Tax Slabs</p>
            </div>
          </div>

          {/* Gross Income Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Gross Taxable Income</span>
              <span className="text-white font-bold">{formatINR(grossIncome)}</span>
            </div>
            <input
              type="range"
              min={250000}
              max={5000000}
              step={50000}
              value={grossIncome}
              onChange={(e) => setGrossIncome(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹2.5 Lakhs</span>
              <span>₹50 Lakhs</span>
            </div>
          </div>

          {/* Section 80C Deductions */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Section 80C Deductions (ELSS/PPF)</span>
              <span className="text-white font-bold">{formatINR(deduction80C)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={150000}
              step={5000}
              value={deduction80C}
              onChange={(e) => setDeduction80C(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹0</span>
              <span>₹1.5 Lakhs (Cap)</span>
            </div>
          </div>

          {/* Section 80D Deductions */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Section 80D (Medical Cover Premium)</span>
              <span className="text-white font-bold">{formatINR(deduction80D)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={25000}
              step={1000}
              value={deduction80D}
              onChange={(e) => setDeduction80D(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹0</span>
              <span>₹25,000 (Cap)</span>
            </div>
          </div>

          {/* Slabs summary */}
          <div className="pt-4 border-t border-white/5 space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Old Scheme Liability:</span>
              <span className="font-semibold text-white">{formatINR(oldTaxVal)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">New Scheme Liability:</span>
              <span className="font-semibold text-white">{formatINR(newTaxVal)}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-dashed border-white/5">
              <span className="text-slate-300 font-bold">Tax Savings via {optimalRegime}:</span>
              <span className="text-md font-bold text-[#00C853] font-display">{formatINR(taxSavings)}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual comparison */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          <div className="p-4 rounded-2xl bg-[#00C853]/5 border border-[#00C853]/15 text-xs text-left leading-relaxed text-slate-300">
            <p>
              💡 <span className="text-white font-bold">Regime Advisory Alert:</span> Based on your basic inputs, selecting the <span className="text-[#00C853] font-bold">{optimalRegime}</span> is optimal, saving you <span className="text-[#00D4FF] font-bold">{formatINR(taxSavings)}</span> annually in direct taxes!
            </p>
          </div>

          {/* Bar Chart comparing Old vs New */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">TAX SCHEME COMPARISON (ANNUAL LIABILITIES)</span>
            <div className="h-56 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#475569" strokeWidth={0.5} tickLine={false} />
                  <YAxis stroke="#475569" strokeWidth={0.5} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#090d16', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                    itemStyle={{ color: '#00D4FF' }}
                    formatter={(v) => [formatINR(v), null]}
                  />
                  <Bar dataKey="Tax" fill="#00D4FF" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default TaxSavingCalculator;
