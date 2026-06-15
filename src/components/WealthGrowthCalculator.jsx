import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiTrendingUp, FiArrowLeft, FiDollarSign } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const WealthGrowthCalculator = () => {
  const { formatINR } = useFinance();
  const [initialCapital, setInitialCapital] = useState(500000);
  const [monthlySaving, setMonthlySaving] = useState(15000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(15);

  // Math: Compound growth of initial capital + monthly savings
  const calculateWealth = () => {
    let balance = initialCapital;
    let totalInvested = initialCapital;
    const monthlyRate = rate / 100 / 12;
    const schedule = [];

    schedule.push({ year: 'Start', Investment: Math.round(totalInvested), Value: Math.round(balance) });

    for (let yr = 1; yr <= years; yr++) {
      for (let m = 1; m <= 12; m++) {
        balance = (balance + monthlySaving) * (1 + monthlyRate);
        totalInvested += monthlySaving;
      }
      schedule.push({
        year: `Yr ${yr}`,
        Investment: Math.round(totalInvested),
        Value: Math.round(balance)
      });
    }

    const estimatedReturns = Math.max(0, balance - totalInvested);

    return {
      schedule,
      totalInvestment: totalInvested,
      estimatedReturns,
      totalValue: balance
    };
  };

  const { schedule, totalInvestment, estimatedReturns, totalValue } = calculateWealth();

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
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-950 border border-white/10 text-[#00D4FF]">
              <FiDollarSign className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Wealth Growth</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Lump-sum + continuous compounding</p>
            </div>
          </div>

          {/* Initial Wealth Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Initial Capital Nest Egg</span>
              <span className="text-white font-bold">{formatINR(initialCapital)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={50000000}
              step={100000}
              value={initialCapital}
              onChange={(e) => setInitialCapital(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹0</span>
              <span>₹5 Crores</span>
            </div>
          </div>

          {/* Monthly Savings Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Continuous Monthly Savings</span>
              <span className="text-white font-bold">{formatINR(monthlySaving)}</span>
            </div>
            <input
              type="range"
              min={500}
              max={1000000}
              step={500}
              value={monthlySaving}
              onChange={(e) => setMonthlySaving(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹500</span>
              <span>₹10 Lakhs</span>
            </div>
          </div>

          {/* CAGR expected rate */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span> CAGR growth rate</span>
              <span className="text-white font-bold">{rate}%</span>
            </div>
            <input
              type="range"
              min={3}
              max={25}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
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
              max={40}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#c084fc]"
            />
          </div>

          {/* Results Summary */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Total Cash Added:</span>
              <span className="font-semibold text-white">{formatINR(totalInvestment)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Estimated Gains:</span>
              <span className="font-semibold text-[#00C853]">{formatINR(estimatedReturns)}</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-dashed border-white/5">
              <span className="text-slate-300 font-bold">Total Wealth Generated:</span>
              <span className="text-lg font-bold text-[#00D4FF] font-display">{formatINR(totalValue)}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Charts */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          {/* Main Growth Area Chart */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">COMPOUND WEALTH ACCUMULATION TIMELINES</span>
            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={schedule} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorWealth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#475569" strokeWidth={0.5} tickLine={false} />
                  <YAxis 
                    stroke="#475569" 
                    strokeWidth={0.5} 
                    tickLine={false} 
                    tickFormatter={(v) => v >= 10000000 ? `${(v/10000000).toFixed(1)}Cr` : v >= 100000 ? `${(v/100000).toFixed(0)}L` : `${v/1000}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#090d16', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                    itemStyle={{ color: '#00D4FF' }}
                    formatter={(v) => [formatINR(v), null]}
                  />
                  <Area type="monotone" dataKey="Value" stroke="#00D4FF" strokeWidth={2.5} fillOpacity={1} fill="url(#colorWealth)" />
                  <Area type="monotone" dataKey="Investment" stroke="#1B263B" strokeWidth={1} fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default WealthGrowthCalculator;
