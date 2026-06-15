import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiTrendingUp, FiActivity, FiShield, FiPercent, FiTrendingDown } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const PortfolioAnalytics = () => {
  const { formatINR, theme } = useFinance();
  const [monthlySIP, setMonthlySIP] = useState(20000);
  const [years, setYears] = useState(15);
  const [expectedRate, setExpectedRate] = useState(13);
  const inflationRate = 6.5; // Standard long-term inflation rate in India

  // Calculate compounding curves
  // 1. Raw Capital: SIP * 12 * years
  // 2. Compounded Value: SIP * ((1+i)^n - 1)/i * (1+i)
  // 3. Inflation Adjusted Value: Compounded Value / (1 + inflation)^years
  const generateSimulatedData = () => {
    const data = [];
    const monthlyRate = expectedRate / 100 / 12;
    const inflationRateMonthly = inflationRate / 100 / 12;
    
    let mutualValue = 0;
    let rawCapital = 0;

    data.push({
      year: 'Start',
      'Tejas Wealth Portfolios': 0,
      'Raw Capital Invested': 0,
      'Inflation-Adjusted Buying Power': 0
    });

    for (let yr = 1; yr <= years; yr++) {
      for (let m = 1; m <= 12; m++) {
        rawCapital += monthlySIP;
        mutualValue = (mutualValue + monthlySIP) * (1 + monthlyRate);
      }
      
      // Discount mutualValue to get inflation-adjusted purchasing power
      const discountFactor = Math.pow(1 + (inflationRate / 100), yr);
      const inflationAdjusted = mutualValue / discountFactor;

      data.push({
        year: `Yr ${yr}`,
        'Tejas Wealth Portfolios': Math.round(mutualValue),
        'Raw Capital Invested': Math.round(rawCapital),
        'Inflation-Adjusted Buying Power': Math.round(inflationAdjusted)
      });
    }
    return data;
  };

  const chartData = generateSimulatedData();
  const finalMutual = chartData[chartData.length - 1]['Tejas Wealth Portfolios'];
  const finalRaw = chartData[chartData.length - 1]['Raw Capital Invested'];
  const finalAdjusted = chartData[chartData.length - 1]['Inflation-Adjusted Buying Power'];
  
  const compoundingBonus = Math.max(0, finalMutual - finalRaw);
  const inflationLoss = Math.max(0, finalMutual - finalAdjusted);

  return (
    <section className="relative z-10 py-24 bg-slate-50/20 border-b border-slate-200/60 dark:bg-slate-900/10 dark:border-white/5 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] flex items-center justify-center">
            <FiActivity className="mr-1.5 animate-pulse" /> LIVE GROWTH SIMULATOR
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 font-display text-slate-900 dark:text-white tracking-tight">
            Live Growth Section
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Simulate dynamic portfolio compounding. Watch the gap widen between cash savings, high-growth direct portfolios, and inflation defense.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Sliders Configuration (Col-5) */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between text-left space-y-6">
            
            <div className="border-b border-slate-100 pb-4 dark:border-slate-800/80">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">GROWTH ENGINES</span>
              <h3 className="text-lg font-bold text-slate-900 font-display mt-0.5 dark:text-white">Compounding Controls</h3>
              <p className="text-xs text-slate-400">Calibrate your hypothetical monthly systematic plan.</p>
            </div>

            <div className="space-y-6 flex-grow">
              {/* Monthly SIP Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Monthly Systematic Investment (SIP)</span>
                  <span className="text-[#10B981] font-extrabold">{formatINR(monthlySIP)}</span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={200000}
                  step={1000}
                  value={monthlySIP}
                  onChange={(e) => setMonthlySIP(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#10B981]"
                />
                <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-500 font-semibold mt-1">
                  <span>₹1,000 /mo</span>
                  <span>₹2 Lakhs /mo</span>
                </div>
              </div>

              {/* Time Horizon Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Investment Timeline</span>
                  <span className="text-[#2563EB] font-extrabold dark:text-[#38BDF8]">{years} Years</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                />
                <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-500 font-semibold mt-1">
                  <span>1 Year</span>
                  <span>30 Years</span>
                </div>
              </div>

              {/* Expected Return Rate Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Direct Plan Returns (Expected CAGR)</span>
                  <span className="text-[#8B5CF6] font-extrabold">{expectedRate}% CAGR</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={18}
                  step={0.5}
                  value={expectedRate}
                  onChange={(e) => setExpectedRate(Number(e.target.value))}
                  className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#8B5CF6]"
                />
                <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-500 font-semibold mt-1">
                  <span>5% (Debt/Liquid)</span>
                  <span>18% (Maximum Equity)</span>
                </div>
              </div>
            </div>

            {/* Fiduciary Notice */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
              <span className="text-[10px] text-slate-400 block font-semibold">
                🛡️ INFLATION STANDARD INDEXED
              </span>
              <p className="text-[9px] text-slate-400 mt-1 leading-relaxed">
                Calculations assume an average Indian inflation benchmark of <strong>{inflationRate}%</strong> to illustrate actual future purchasing power.
              </p>
            </div>

          </div>

          {/* Graph and Key metrics (Col-7) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Live Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Card 1: Raw Capital */}
              <div className="glass-card rounded-2xl p-5 text-left">
                <span className="text-[10px] text-slate-550 dark:text-slate-400 uppercase tracking-wider block font-bold">Total Capital Contributed</span>
                <span className="text-lg font-extrabold text-slate-900 block mt-1 dark:text-white">{formatINR(finalRaw)}</span>
                <span className="text-[9px] text-slate-400 mt-1 block">Sum of SIP contributions</span>
              </div>
              {/* Card 2: Tejas Direct Value */}
              <div className="glass-card rounded-2xl p-5 text-left border-t-4 border-t-[#2563EB] shadow-md">
                <span className="text-[10px] text-[#2563EB] uppercase tracking-wider block font-extrabold">Tejas Compounded Corpus</span>
                <span className="text-xl font-black text-[#2563EB] block mt-1 dark:text-[#38BDF8]">{formatINR(finalMutual)}</span>
                <span className="text-[9px] text-emerald-500 font-bold mt-1 block">Compounding: +{formatINR(compoundingBonus)}</span>
              </div>
              {/* Card 3: Inflation Adjusted */}
              <div className="glass-card rounded-2xl p-5 text-left border-t-4 border-t-amber-500">
                <span className="text-[10px] text-amber-600 uppercase tracking-wider block font-bold dark:text-amber-400">Purchasing Power Value</span>
                <span className="text-lg font-extrabold text-slate-900 block mt-1 dark:text-white">{formatINR(finalAdjusted)}</span>
                <span className="text-[9px] text-slate-400 mt-1 block font-medium">Discounted at {inflationRate}% inflation</span>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="glass-card rounded-3xl p-5 md:p-6 text-left flex-grow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">WEALTH COMPOUNDING CURVES</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">Hypothetical growth projection</span>
                </div>
                {/* Legends */}
                <div className="flex items-center space-x-3 text-[10px] font-bold">
                  <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-[#2563EB] mr-1.5" /> Tejas Direct</span>
                  <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-[#10B981] mr-1.5" /> Capital</span>
                  <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-amber-500 mr-1.5" /> Real Value</span>
                </div>
              </div>

              {/* Area Chart Container */}
              <div className="h-64 w-full text-[10px] font-bold text-slate-500">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="growthTejasCurve" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.18}/>
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="growthRawCurve" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="growthAdjustedCurve" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FBBF24" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#FBBF24" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="year" stroke="#94a3b8" strokeWidth={0.5} tickLine={false} />
                    <YAxis 
                      stroke="#94a3b8" 
                      strokeWidth={0.5} 
                      tickLine={false} 
                      tickFormatter={(v) => v >= 10000000 ? `${(v/10000000).toFixed(1)}Cr` : v >= 100000 ? `${(v/100000).toFixed(0)}L` : `${v/1000}`}
                    />
                    <Tooltip
                      contentStyle={{ backgroundColor: theme === 'dark' ? '#1e293b' : '#fff', borderColor: 'rgba(15,23,42,0.08)', borderRadius: '12px', color: '#000', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
                      labelStyle={{ fontWeight: 'bold', color: theme === 'dark' ? '#fff' : '#0f172a' }}
                      itemStyle={{ color: '#2563EB' }}
                      formatter={(v) => [formatINR(v), null]}
                    />
                    <Area type="monotone" dataKey="Tejas Wealth Portfolios" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#growthTejasCurve)" />
                    <Area type="monotone" dataKey="Raw Capital Invested" stroke="#10B981" strokeWidth={1.5} fillOpacity={1} fill="url(#growthRawCurve)" />
                    <Area type="monotone" dataKey="Inflation-Adjusted Buying Power" stroke="#fbbf24" strokeWidth={1} fillOpacity={1} fill="url(#growthAdjustedCurve)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Callout */}
              <div className="mt-4 p-4.5 rounded-2xl bg-amber-50/70 border border-amber-100/50 text-[11px] text-slate-650 text-left dark:bg-amber-950/20 dark:border-amber-900/30 dark:text-slate-350 leading-relaxed">
                ⚠️ <strong>Inflation Impact Warning:</strong> Over {years} years, inflation of {inflationRate}% will erode your hypothetical future corpus buying power by <span className="text-red-500 font-extrabold">{formatINR(inflationLoss)}</span>. This demonstrates why safe debt options and low-yield traditional accounts fail: you must invest in benchmark-beating direct equities to secure authentic wealth gains.
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default PortfolioAnalytics;
