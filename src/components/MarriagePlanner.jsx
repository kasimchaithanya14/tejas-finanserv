import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiSliders, FiArrowLeft, FiActivity } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const MarriagePlanner = () => {
  const { formatINR } = useFinance();
  const [costToday, setCostToday] = useState(1000000);
  const [years, setYears] = useState(8);
  const [saved, setSaved] = useState(100000);
  const [inflation, setInflation] = useState(8);
  const [rate, setRate] = useState(12);

  // Math
  const futureCost = costToday * Math.pow(1 + inflation / 100, years);
  const gap = Math.max(0, futureCost - saved);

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
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-950 border border-white/10 text-[#fb7185]">
              <FiSliders className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Marriage Planner</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Lifestyle Milestone Compounding</p>
            </div>
          </div>

          {/* Wedding Cost Today */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Estimated Wedding Cost Today</span>
              <span className="text-white font-bold">{formatINR(costToday)}</span>
            </div>
            <input
              type="range"
              min={50000}
              max={10000000}
              step={50000}
              value={costToday}
              onChange={(e) => setCostToday(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#fb7185]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹50,000</span>
              <span>₹1 Crore</span>
            </div>
          </div>

          {/* Horizon */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Years to Event Milestone</span>
              <span className="text-white font-bold">{years} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
          </div>

          {/* Saved */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Initial Wedding Reserves</span>
              <span className="text-white font-bold">{formatINR(saved)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={costToday}
              step={10000}
              value={saved}
              onChange={(e) => setSaved(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
          </div>

          {/* Wedding Inflation */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Expected Event Inflation</span>
              <span className="text-rose-400 font-bold">{inflation}%</span>
            </div>
            <input
              type="range"
              min={3}
              max={15}
              step={0.5}
              value={inflation}
              onChange={(e) => setInflation(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#fb7185]"
            />
          </div>

          {/* Rate */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Expected Growth CAGR</span>
              <span className="text-white font-bold">{rate}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={18}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
          </div>

        </div>

        {/* Right Column: Visual calculations */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl border border-white/5 p-4 text-left bg-slate-900/10">
              <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Future Event Cost</span>
              <span className="text-sm font-bold text-rose-400 block mt-1">{formatINR(futureCost)}</span>
              <span className="text-[8px] text-slate-500 mt-1 block">Indexed in {years} yrs</span>
            </div>
            <div className="glass-card rounded-xl border border-white/5 p-4 text-left bg-slate-900/10">
              <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Target Funding Gap</span>
              <span className="text-sm font-bold text-white block mt-1">{formatINR(gap)}</span>
              <span className="text-[8px] text-slate-500 mt-1 block">Amount to build</span>
            </div>
            <div className="glass-card rounded-xl border border-[#fb7185]/25 p-4 text-left bg-slate-900/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#fb7185]"></div>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Monthly SIP Required</span>
              <span className="text-sm font-bold text-[#fb7185] block mt-1">{formatINR(requiredSIP)}</span>
              <span className="text-[8px] text-[#00C853] font-semibold mt-1 block">At {rate}% CAGR returns</span>
            </div>
          </div>

          {/* Growth Area Chart */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">WEDDING Milestones compounding pathway</span>
            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorMar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fb7185" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#fb7185" stopOpacity={0}/>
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
                    itemStyle={{ color: '#fb7185' }}
                    formatter={(v) => [formatINR(v), null]}
                  />
                  <Area type="monotone" dataKey="Value" stroke="#fb7185" strokeWidth={2.5} fillOpacity={1} fill="url(#colorMar)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default MarriagePlanner;
