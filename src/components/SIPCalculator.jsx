import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiTrendingUp, FiArrowLeft, FiPieChart, FiDollarSign } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const SIPCalculator = () => {
  const { formatINR, calculateSIP } = useFinance();
  const [monthly, setMonthly] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const { totalInvestment, estimatedReturns, totalValue } = calculateSIP(monthly, rate, years);

  // Generate growth chart data
  const generateChartData = () => {
    const data = [];
    const monthlyRate = rate / 100 / 12;
    let accumulated = 0;
    
    data.push({ year: 'Start', Investment: 0, Returns: 0, Value: 0 });

    for (let yr = 1; yr <= years; yr++) {
      const investedThisYear = monthly * 12 * yr;
      
      // Calculate SIP compounding up to this year
      const totalVal = monthly * ((Math.pow(1 + monthlyRate, yr * 12) - 1) / monthlyRate) * (1 + monthlyRate);
      const estReturns = Math.max(0, totalVal - investedThisYear);

      data.push({
        year: `Yr ${yr}`,
        Investment: Math.round(investedThisYear),
        Returns: Math.round(estReturns),
        Value: Math.round(totalVal)
      });
    }
    return data;
  };

  const chartData = generateChartData();

  const pieData = [
    { name: 'Principal Invested', value: Math.round(totalInvestment), color: '#1B263B' },
    { name: 'Estimated Returns', value: Math.round(estimatedReturns), color: '#00C853' }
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
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-950 border border-white/10 text-[#00D4FF]">
              <FiTrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">SIP Calculator</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Systematic Investment Plan</p>
            </div>
          </div>

          {/* Monthly Investment Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Monthly Allocation</span>
              <span className="text-white font-bold">{formatINR(monthly)}</span>
            </div>
            <input
              type="range"
              min={500}
              max={1000000}
              step={500}
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹500</span>
              <span>₹10 Lakhs</span>
            </div>
          </div>

          {/* Interest Rate Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Expected Annual Return</span>
              <span className="text-white font-bold">{rate}% CAGR</span>
            </div>
            <input
              type="range"
              min={2}
              max={30}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>2% (Savings)</span>
              <span>30% (High Volatility)</span>
            </div>
          </div>

          {/* Time Period Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Time Frame</span>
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
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>1 Year</span>
              <span>40 Years</span>
            </div>
          </div>

          {/* Summary results list */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Total Invested:</span>
              <span className="font-semibold text-white">{formatINR(totalInvestment)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Est. Returns:</span>
              <span className="font-semibold text-[#00C853]">{formatINR(estimatedReturns)}</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-dashed border-white/5">
              <span className="text-slate-300 font-bold">Accumulated Value:</span>
              <span className="text-lg font-bold text-[#00D4FF] font-display">{formatINR(totalValue)}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Charts */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          {/* Main Growth Area Chart */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">WEALTH GROWTH OVER TIME</span>
            <div className="h-56 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSIP" x1="0" y1="0" x2="0" y2="1">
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
                  <Area type="monotone" dataKey="Value" stroke="#00D4FF" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSIP)" />
                  <Area type="monotone" dataKey="Investment" stroke="#1B263B" strokeWidth={1} fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Breakdown Pie Chart Card */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 grid grid-cols-1 md:grid-cols-2 items-center gap-6 text-left">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2">Asset Composition</span>
              <h3 className="text-sm font-semibold text-white leading-relaxed mb-4">Investment proportion analysis</h3>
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
                    <span className="h-2.5 w-2.5 rounded bg-[#00C853] mr-2" /> Compound Gains
                  </span>
                  <span className="font-bold text-[#00C853]">
                    {Math.round((estimatedReturns / totalValue) * 100) || 0}%
                  </span>
                </div>
              </div>
            </div>

            {/* Recharts Pie */}
            <div className="h-36 w-full flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={50}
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

export default SIPCalculator;
