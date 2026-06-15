import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { FiDollarSign, FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const RDCalculator = () => {
  const { formatINR } = useFinance();
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(6.8);
  const [years, setYears] = useState(5);

  // Math: Recurring Deposit month-by-month compounding
  const calculateRD = () => {
    let totalInvestment = 0;
    let maturityValue = 0;
    const monthlyRate = rate / 100 / 12;
    const totalMonths = years * 12;

    for (let m = 1; m <= totalMonths; m++) {
      totalInvestment += monthly;
      maturityValue = (maturityValue + monthly) * (1 + monthlyRate);
    }

    return {
      totalInvestment,
      totalInterest: Math.max(0, maturityValue - totalInvestment),
      maturityValue
    };
  };

  const { totalInvestment, totalInterest, maturityValue } = calculateRD();

  const pieData = [
    { name: 'Total Principal', value: Math.round(totalInvestment), color: '#1B263B' },
    { name: 'Interest Accrued', value: Math.round(totalInterest), color: '#F5B942' }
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
              <FiDollarSign className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">RD Calculator</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Recurring Deposit compounder</p>
            </div>
          </div>

          {/* Monthly deposit */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Monthly Deposit</span>
              <span className="text-white font-bold">{formatINR(monthly)}</span>
            </div>
            <input
              type="range"
              min={500}
              max={100000}
              step={500}
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹500</span>
              <span>₹1 Lakh</span>
            </div>
          </div>

          {/* Rate */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>RD Interest Rate</span>
              <span className="text-white font-bold">{rate}% p.a.</span>
            </div>
            <input
              type="range"
              min={3}
              max={12}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>3%</span>
              <span>12%</span>
            </div>
          </div>

          {/* Years */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Tenure Period</span>
              <span className="text-white font-bold">{years} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>1 Year</span>
              <span>15 Years</span>
            </div>
          </div>

          {/* Results Summary */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Total Invested:</span>
              <span className="font-semibold text-white">{formatINR(totalInvestment)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Interest Earned:</span>
              <span className="font-semibold text-[#00C853]">{formatINR(totalInterest)}</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-dashed border-white/5">
              <span className="text-slate-300 font-bold">Maturity Payout Value:</span>
              <span className="text-lg font-bold text-[#00D4FF] font-display">{formatINR(maturityValue)}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual proportion */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center">
          
          <div className="glass-card rounded-3xl border border-white/10 p-6 md:p-8 bg-slate-900/40 grid grid-cols-1 md:grid-cols-2 items-center gap-6 text-left h-full">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2">Maturity Composition</span>
              <h3 className="text-sm font-semibold text-white leading-relaxed mb-4">RD Principal vs Interest</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#1B263B] mr-2" /> Principal
                  </span>
                  <span className="font-bold text-white">
                    {Math.round((totalInvestment / maturityValue) * 100) || 0}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#F5B942] mr-2" /> Interest Accrued
                  </span>
                  <span className="font-bold text-[#F5B942]">
                    {Math.round((totalInterest / maturityValue) * 100) || 0}%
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

export default RDCalculator;
