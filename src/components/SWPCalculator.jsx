import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiDollarSign, FiArrowLeft, FiActivity } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const SWPCalculator = () => {
  const { formatINR } = useFinance();
  const [capital, setCapital] = useState(5000000);
  const [withdrawal, setWithdrawal] = useState(30000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(15);

  // Calculate SWP year-by-year schedule
  const generateSWPSchedule = () => {
    const data = [];
    const monthlyRate = rate / 100 / 12;
    let balance = capital;
    let totalWithdrawn = 0;

    data.push({ year: 'Start', Balance: Math.round(balance), Withdrawn: 0 });

    for (let yr = 1; yr <= years; yr++) {
      for (let m = 1; m <= 12; m++) {
        if (balance > 0) {
          balance = (balance - withdrawal) * (1 + monthlyRate);
          totalWithdrawn += withdrawal;
        } else {
          balance = 0;
        }
      }
      data.push({
        year: `Yr ${yr}`,
        Balance: Math.round(Math.max(0, balance)),
        Withdrawn: Math.round(totalWithdrawn)
      });
    }
    return {
      schedule: data,
      finalBalance: balance,
      totalWithdrawn
    };
  };

  const { schedule, finalBalance, totalWithdrawn } = generateSWPSchedule();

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
              <h1 className="text-xl font-bold text-white font-display">SWP Calculator</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Systematic Withdrawal Plan</p>
            </div>
          </div>

          {/* Initial Capital Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Initial Capital Nest Egg</span>
              <span className="text-white font-bold">{formatINR(capital)}</span>
            </div>
            <input
              type="range"
              min={100000}
              max={100000000}
              step={500000}
              value={capital}
              onChange={(e) => setCapital(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹1 Lakh</span>
              <span>₹10 Crores</span>
            </div>
          </div>

          {/* Monthly Withdrawal Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Monthly Withdrawal Desired</span>
              <span className="text-white font-[#00C853] font-bold">{formatINR(withdrawal)}</span>
            </div>
            <input
              type="range"
              min={1000}
              max={500000}
              step={1000}
              value={withdrawal}
              onChange={(e) => setWithdrawal(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹1,000</span>
              <span>₹5 Lakhs</span>
            </div>
          </div>

          {/* Expected returns rate */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Expected Annual Portfolio Return</span>
              <span className="text-white font-bold">{rate}% CAGR</span>
            </div>
            <input
              type="range"
              min={3}
              max={18}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>3%</span>
              <span>18%</span>
            </div>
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
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#c084fc]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>1 Year</span>
              <span>40 Years</span>
            </div>
          </div>

          {/* Result Summaries */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Total Capital Payouts:</span>
              <span className="font-semibold text-[#00C853]">{formatINR(totalWithdrawn)}</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-dashed border-white/5">
              <span className="text-slate-300 font-bold">End Capital Balance:</span>
              <span className={`text-lg font-bold font-display ${finalBalance > 0 ? 'text-[#00D4FF]' : 'text-rose-400'}`}>
                {formatINR(finalBalance)}
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual capital tracking */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          {/* Sustainability Alert */}
          <div className={`p-4 rounded-2xl border text-xs text-left leading-relaxed ${
            finalBalance > 0 
              ? 'bg-[#00C853]/5 border-[#00C853]/15 text-slate-300' 
              : 'bg-rose-400/5 border-rose-400/15 text-slate-300'
          }`}>
            {finalBalance > 0 ? (
              <p>
                ✅ <span className="text-white font-bold">Sustainable Withdrawal:</span> Your initial capital compounds faster than your withdrawal rate. At the end of {years} years, you still retain <span className="text-[#00C853] font-bold">{formatINR(finalBalance)}</span> as a backup nest egg.
              </p>
            ) : (
              <p>
                ⚠️ <span className="text-rose-400 font-bold">Unsustainable Withdrawal Rate:</span> Your withdrawal speed exceeds your portfolio compounding rate. Your capital runs out before the {years} year mark. Try reducing your monthly withdrawal slider or allocating to higher-yield portfolios.
              </p>
            )}
          </div>

          {/* Area Chart */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">PORTFOLIO BALANCES OVER TIME</span>
            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={schedule} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSWP" x1="0" y1="0" x2="0" y2="1">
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
                  <Area type="monotone" dataKey="Balance" stroke="#00D4FF" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSWP)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SWPCalculator;
