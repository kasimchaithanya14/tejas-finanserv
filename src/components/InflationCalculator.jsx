import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiTrendingUp, FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const InflationCalculator = () => {
  const { formatINR } = useFinance();
  const [expense, setExpense] = useState(50000);
  const [inflation, setInflation] = useState(6.5);
  const [years, setYears] = useState(15);

  // Math: Inflation compounding
  const futureCost = expense * Math.pow(1 + inflation / 100, years);
  const depreciatedValue = expense / Math.pow(1 + inflation / 100, years);

  // Generate growth chart data
  const generateChartData = () => {
    const data = [];
    data.push({
      year: 'Start',
      'Future Expense Cost': Math.round(expense),
      'Today Cash Value': Math.round(expense)
    });

    for (let yr = 1; yr <= years; yr++) {
      const fCost = expense * Math.pow(1 + inflation / 100, yr);
      const dVal = expense / Math.pow(1 + inflation / 100, yr);

      data.push({
        year: `Yr ${yr}`,
        'Future Expense Cost': Math.round(fCost),
        'Today Cash Value': Math.round(dVal)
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
              <FiTrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Inflation Calculator</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Depreciation & cost calibration</p>
            </div>
          </div>

          {/* Monthly Expense */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Today's Monthly Expenses</span>
              <span className="text-white font-bold">{formatINR(expense)}</span>
            </div>
            <input
              type="range"
              min={1000}
              max={1000000}
              step={1000}
              value={expense}
              onChange={(e) => setExpense(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#fb7185]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹1,000</span>
              <span>₹10 Lakhs</span>
            </div>
          </div>

          {/* Inflation Rate Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Annual Inflation Rate</span>
              <span className="text-rose-400 font-bold">{inflation}%</span>
            </div>
            <input
              type="range"
              min={2}
              max={15}
              step={0.1}
              value={inflation}
              onChange={(e) => setInflation(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#fb7185]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>2%</span>
              <span>15%</span>
            </div>
          </div>

          {/* Tenure Slider */}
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
          </div>

          {/* Summary results */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Future Indexed Cost:</span>
              <span className="font-semibold text-rose-400">{formatINR(futureCost)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Purchasing Power Value:</span>
              <span className="font-semibold text-[#00C853]">{formatINR(depreciatedValue)}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Charts */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          <div className="p-4 rounded-2xl bg-rose-400/5 border border-rose-400/15 text-xs text-left leading-relaxed text-slate-300">
            <p>
              📉 <span className="text-white font-bold">The Silent Wealth Killer:</span> Due to {inflation}% annual inflation, today's monthly budget of {formatINR(expense)} will require <span className="text-rose-400 font-bold">{formatINR(futureCost)}</span> in {years} years just to maintain your exact same standard of living!
            </p>
          </div>

          {/* Main Growth Area Chart */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">INFLATION COMPOUND COST VS TODAY CASH PURCHASING VALUE</span>
            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fb7185" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#fb7185" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00C853" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#00C853" stopOpacity={0}/>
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
                  <Area type="monotone" dataKey="Future Expense Cost" stroke="#fb7185" strokeWidth={2} fillOpacity={1} fill="url(#colorCost)" />
                  <Area type="monotone" dataKey="Today Cash Value" stroke="#00C853" strokeWidth={1} fillOpacity={1} fill="url(#colorVal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default InflationCalculator;
