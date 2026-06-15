import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { FiPercent, FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const CompoundInterestCalculator = () => {
  const { formatINR } = useFinance();
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(10);
  const [frequency, setFrequency] = useState(12); // default monthly compound

  // Math: Compound Interest
  // Formula: A = P * (1 + r/n)^nt
  const calculateCompound = () => {
    const P = principal;
    const r = rate / 100;
    const n = frequency;
    const t = years;

    const totalValue = P * Math.pow(1 + r / n, n * t);
    const totalInterest = Math.max(0, totalValue - P);

    return {
      totalInvestment: P,
      totalInterest,
      totalValue
    };
  };

  const { totalInvestment, totalInterest, totalValue } = calculateCompound();

  const pieData = [
    { name: 'Principal Invested', value: Math.round(totalInvestment), color: '#1B263B' },
    { name: 'Compound Interest', value: Math.round(totalInterest), color: '#00C853' }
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
              <FiPercent className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Compound Interest</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Multi-frequency compounding planner</p>
            </div>
          </div>

          {/* Principal Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Principal Principal</span>
              <span className="text-white font-bold">{formatINR(principal)}</span>
            </div>
            <input
              type="range"
              min={1000}
              max={10000000}
              step={1000}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹1,000</span>
              <span>₹1 Crore</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Annual Interest Rate</span>
              <span className="text-white font-bold">{rate}% p.a.</span>
            </div>
            <input
              type="range"
              min={2}
              max={25}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
          </div>

          {/* Tenure Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Tenure Period</span>
              <span className="text-white font-bold">{years} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={40}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
          </div>

          {/* Compounding Frequency selection */}
          <div className="text-xs text-slate-300">
            <span className="block mb-2 font-medium">Select Compounding Frequency:</span>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 12, label: 'Monthly' },
                { id: 4, label: 'Quarterly' },
                { id: 2, label: 'Half-Yr' },
                { id: 1, label: 'Yearly' }
              ].map((freq) => (
                <button
                  key={freq.id}
                  onClick={() => setFrequency(freq.id)}
                  className={`p-2 rounded-xl border text-center font-semibold text-[10px] sm:text-xs transition-all ${
                    frequency === freq.id
                      ? 'bg-[#00C853]/20 border-[#00C853] text-white'
                      : 'bg-slate-950 border-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{freq.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results Summary */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Total Principal:</span>
              <span className="font-semibold text-white">{formatINR(totalInvestment)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Compound Gains:</span>
              <span className="font-semibold text-[#00C853]">{formatINR(totalInterest)}</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-dashed border-white/5">
              <span className="text-slate-300 font-bold">Maturity Payout:</span>
              <span className="text-lg font-bold text-[#00D4FF] font-display">{formatINR(totalValue)}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual proportion */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center">
          
          <div className="glass-card rounded-3xl border border-white/10 p-6 md:p-8 bg-slate-900/40 grid grid-cols-1 md:grid-cols-2 items-center gap-6 text-left h-full">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2">Compounding Composition</span>
              <h3 className="text-sm font-semibold text-white leading-relaxed mb-4">Compound proportions</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#1B263B] mr-2" /> Principal
                  </span>
                  <span className="font-bold text-white">
                    {Math.round((totalInvestment / totalValue) * 100) || 0}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#00C853] mr-2" /> Gains accrued
                  </span>
                  <span className="font-bold text-[#00C853]">
                    {Math.round((totalInterest / totalValue) * 100) || 0}%
                  </span>
                </div>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="h-44 w-full flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={55}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#090d16', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(v) => [formatINR(v), null]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CompoundInterestCalculator;
