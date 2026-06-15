import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiSliders, FiArrowLeft, FiTarget, FiHelpCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const GoalPlanner = () => {
  const { formatINR } = useFinance();
  const [target, setTarget] = useState(5000000);
  const [years, setYears] = useState(10);
  const [saved, setSaved] = useState(500000);
  const [rate, setRate] = useState(12);

  const gap = Math.max(0, target - saved);
  const i = rate / 100 / 12;
  const n = years * 12;
  const requiredSIP = i > 0 && n > 0
    ? gap * i / ((Math.pow(1 + i, n) - 1) * (1 + i))
    : gap / n;

  // Generate chart data
  const generateChartData = () => {
    const data = [];
    const monthlyRate = rate / 100 / 12;
    let balance = saved;
    data.push({ year: 'Start', Value: Math.round(balance) });

    for (let yr = 1; yr <= years; yr++) {
      for (let m = 1; m <= 12; m++) {
        balance = (balance + requiredSIP) * (1 + monthlyRate);
      }
      data.push({
        year: `Yr ${yr}`,
        Value: Math.round(balance)
      });
    }
    return data;
  };

  const chartData = generateChartData();
  const percent = Math.min(100, Math.round((saved / target) * 100));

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
              <FiTarget className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Goal Planner</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Milestones Savings Architect</p>
            </div>
          </div>

          {/* Target Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Goal Cost Target</span>
              <span className="text-white font-bold">{formatINR(target)}</span>
            </div>
            <input
              type="range"
              min={100000}
              max={25000000}
              step={100000}
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹1 Lakh</span>
              <span>₹2.5 Crores</span>
            </div>
          </div>

          {/* Years Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Time Frame</span>
              <span className="text-white font-bold">{years} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>1 Year</span>
              <span>30 Years</span>
            </div>
          </div>

          {/* Saved Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Initial Savings Accumulation</span>
              <span className="text-white font-bold">{formatINR(saved)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={target}
              step={10000}
              value={saved}
              onChange={(e) => setSaved(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹0</span>
              <span>Target Cost</span>
            </div>
          </div>

          {/* Returns Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span> CAGR Compounding Rate</span>
              <span className="text-white font-bold">{rate}%</span>
            </div>
            <input
              type="range"
              min={4}
              max={20}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#c084fc]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>4%</span>
              <span>20%</span>
            </div>
          </div>

          {/* Progress */}
          <div className="pt-2 text-xs text-slate-300">
            <div className="flex justify-between mb-1.5 font-medium">
              <span>Current Progress</span>
              <span className="font-bold text-white">{percent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#00C853]" style={{ width: `${percent}%` }} />
            </div>
          </div>

        </div>

        {/* Right Column: Visual calculations */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card rounded-xl border border-white/5 p-4 text-left bg-slate-900/10">
              <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Remaining Gap</span>
              <span className="text-md font-bold text-white block mt-1">{formatINR(gap)}</span>
            </div>
            <div className="glass-card rounded-xl border border-white/5 p-4 text-left bg-slate-900/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-gradient-to-b from-[#00D4FF] to-[#00C853]"></div>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Monthly Investment Required</span>
              <span className="text-md font-bold text-[#00D4FF] block mt-1">{formatINR(requiredSIP)}</span>
            </div>
          </div>

          {/* Growth Area Chart */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">PROJECTED WEALTH GROWTH FOR GOAL</span>
            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorGoal" x1="0" y1="0" x2="0" y2="1">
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
                  <Area type="monotone" dataKey="Value" stroke="#00D4FF" strokeWidth={2.5} fillOpacity={1} fill="url(#colorGoal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default GoalPlanner;
