import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { 
  FiHome, 
  FiBookOpen, 
  FiCompass, 
  FiAward, 
  FiTrendingUp, 
  FiShield,
  FiDollarSign 
} from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const initialGoals = [
  { id: 'home', title: "Dream Home Plan", icon: FiHome, defaultTarget: 8000000, defaultYears: 10, defaultSaved: 1000000, rate: 12, color: "#2563EB" },
  { id: 'education', title: "Child Education", icon: FiBookOpen, defaultTarget: 4000000, defaultYears: 8, defaultSaved: 500000, rate: 13, color: "#38BDF8" },
  { id: 'car', title: "Luxury Car Plan", icon: FiTrendingUp, defaultTarget: 3000000, defaultYears: 5, defaultSaved: 300000, rate: 12, color: "#10B981" },
  { id: 'retire', title: "Retirement Horizon", icon: FiShield, defaultTarget: 30000000, defaultYears: 20, defaultSaved: 2000000, rate: 12, color: "#8B5CF6" },
  { id: 'travel', title: "World Odyssey", icon: FiCompass, defaultTarget: 2000000, defaultYears: 3, defaultSaved: 400000, rate: 10, color: "#F43F5E" },
  { id: 'emergency', title: "Emergency Cushion", icon: FiDollarSign, defaultTarget: 600000, defaultYears: 2, defaultSaved: 200000, rate: 7, color: "#FBBF24" }
];

const GoalBasedInvesting = () => {
  const { formatINR, theme } = useFinance();
  const [activeGoalId, setActiveGoalId] = useState('home');
  const [targetAmount, setTargetAmount] = useState(8000000);
  const [years, setYears] = useState(10);
  const [saved, setSaved] = useState(1000000);
  const [expectedRate, setExpectedRate] = useState(12);

  // Sync state when active goal changes
  useEffect(() => {
    const selected = initialGoals.find(g => g.id === activeGoalId);
    if (selected) {
      setTargetAmount(selected.defaultTarget);
      setYears(selected.defaultYears);
      setSaved(selected.defaultSaved);
      setExpectedRate(selected.rate);
    }
  }, [activeGoalId]);

  // Calculate required math
  const gap = Math.max(0, targetAmount - saved);
  const i = expectedRate / 100 / 12;
  const n = years * 12;
  const requiredSIP = i > 0 && n > 0
    ? gap * i / ((Math.pow(1 + i, n) - 1) * (1 + i))
    : gap / n;

  // Target Completion Date
  const currentYear = new Date().getFullYear();
  const completionMonth = new Date().toLocaleString('default', { month: 'short' });
  const completionDate = `${completionMonth} ${currentYear + years}`;

  // SVG Progress Ring calculations
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = Math.min(100, Math.round((saved / targetAmount) * 100));
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  // Expected returns & total wealth generated
  const generateChartData = () => {
    const data = [];
    const monthlyRateMutual = expectedRate / 100 / 12;
    const monthlyRateBank = 5.2 / 100 / 12; // Bank Term Deposit average
    
    let mutualValue = saved;
    let bankValue = saved;

    data.push({
      year: 'Start',
      'Tejas Wealth Portfolios': Math.round(mutualValue),
      'Traditional Savings': Math.round(bankValue)
    });

    for (let yr = 1; yr <= years; yr++) {
      for (let m = 1; m <= 12; m++) {
        mutualValue = (mutualValue + requiredSIP) * (1 + monthlyRateMutual);
        bankValue = (bankValue + requiredSIP) * (1 + monthlyRateBank);
      }
      data.push({
        year: `Yr ${yr}`,
        'Tejas Wealth Portfolios': Math.round(mutualValue),
        'Traditional Savings': Math.round(bankValue)
      });
    }
    return data;
  };

  const chartData = generateChartData();
  const activeGoal = initialGoals.find(g => g.id === activeGoalId);

  // Wealth created from direct compounding
  const finalMutual = chartData[chartData.length - 1]['Tejas Wealth Portfolios'];
  const finalBank = chartData[chartData.length - 1]['Traditional Savings'];
  const compoundingBonus = Math.max(0, finalMutual - finalBank);

  return (
    <section className="relative z-10 py-24 bg-slate-50/50 border-b border-slate-200/60 dark:bg-slate-900/10 dark:border-white/5 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">
            GOAL-BASED WEALTH ARCHITECT
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 font-display text-slate-900 dark:text-white tracking-tight">
            Investment Goals
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Plan, customize, and secure your major life milestones. Calibrate your parameters below and let our fiduciary models project direct compounding growth.
          </p>
        </div>

        {/* Goals Grid Selector */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 mb-12">
          {initialGoals.map((goal) => {
            const Icon = goal.icon;
            const isActive = activeGoalId === goal.id;
            return (
              <motion.button
                key={goal.id}
                onClick={() => setActiveGoalId(goal.id)}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`flex flex-col items-center p-5 rounded-2xl border transition-all text-center relative overflow-hidden group cursor-pointer ${
                  isActive 
                    ? 'bg-white border-[#2563EB] shadow-[0_10px_25px_rgba(37,99,235,0.08)] dark:bg-slate-900 dark:border-[#38BDF8]' 
                    : 'bg-white/60 border-slate-200/60 hover:border-slate-300 dark:bg-slate-900/40 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div 
                  className={`h-11 w-11 flex items-center justify-center rounded-xl mb-3 border transition-colors ${
                    isActive 
                      ? 'bg-blue-50 text-[#2563EB] border-blue-200/50 dark:bg-slate-950 dark:text-[#38BDF8] dark:border-[#38BDF8]/20' 
                      : 'bg-slate-50 text-slate-500 border-slate-200/50 dark:bg-slate-950 dark:text-slate-400 dark:border-slate-800'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`text-xs font-bold tracking-tight font-display transition-colors ${
                  isActive ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                }`}>{goal.title}</span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ backgroundColor: goal.color }} />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Configurator Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Sliders Configuration */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between text-left space-y-6">
            
            {/* Header info with dynamic Progress Ring */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-5 dark:border-slate-800/80">
              <div className="flex items-center space-x-3">
                <div 
                  className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-slate-950 dark:border-slate-850"
                  style={{ color: activeGoal?.color }}
                >
                  {activeGoal && React.createElement(activeGoal.icon, { className: "h-5.5 w-5.5" })}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display dark:text-white">{activeGoal?.title}</h3>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Target: {completionDate}</p>
                </div>
              </div>

              {/* SVG Stroke Progress Ring */}
              <div className="relative flex items-center justify-center h-16 w-16 select-none shrink-0">
                <svg className="transform -rotate-90 w-16 h-16">
                  {/* Background Circle */}
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    className="stroke-slate-100 dark:stroke-slate-800"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  {/* Foreground Dash Ring */}
                  <motion.circle
                    cx="32"
                    cy="32"
                    r={radius}
                    stroke={activeGoal?.color || '#2563EB'}
                    strokeWidth="4.5"
                    fill="transparent"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-[10px] font-extrabold text-slate-850 dark:text-slate-100">{progressPercent}%</span>
                  <span className="text-[7px] font-bold text-slate-400 dark:text-slate-500 uppercase">Funded</span>
                </div>
              </div>
            </div>

            {/* Slider Inputs */}
            <div className="space-y-5.5 flex-grow">
              {/* Target Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Milestone Goal Corpus</span>
                  <span className="text-slate-900 font-bold dark:text-white">{formatINR(targetAmount)}</span>
                </div>
                <input
                  type="range"
                  min={200000}
                  max={50000000}
                  step={200000}
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(Number(e.target.value))}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-[#2563EB]"
                />
                <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-500 font-medium mt-1">
                  <span>₹2 Lakhs</span>
                  <span>₹5 Crores</span>
                </div>
              </div>

              {/* Time Horizon Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Target Year Frame</span>
                  <span className="text-slate-900 font-bold dark:text-white">{years} Years ({completionDate})</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-[#38BDF8]"
                />
                <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-500 font-medium mt-1">
                  <span>1 Year</span>
                  <span>30 Years</span>
                </div>
              </div>

              {/* Saved So Far Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Initial Capital In Hand</span>
                  <span className="text-slate-900 font-bold dark:text-white">{formatINR(saved)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={targetAmount}
                  step={Math.max(10000, Math.round(targetAmount / 50))}
                  value={saved}
                  onChange={(e) => setSaved(Number(e.target.value))}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-[#10B981]"
                />
                <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-500 font-medium mt-1">
                  <span>₹0 Saved</span>
                  <span>Target Amount</span>
                </div>
              </div>

              {/* Compounding expected rate */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-350 mb-2">
                  <span>Expected Compounding (CAGR)</span>
                  <span className="text-slate-900 font-bold dark:text-white">{expectedRate}% Annual</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={18}
                  step={0.5}
                  value={expectedRate}
                  onChange={(e) => setExpectedRate(Number(e.target.value))}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-[#8B5CF6]"
                />
                <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-500 font-medium mt-1">
                  <span>5% (Debt Only)</span>
                  <span>18% (Direct Equity)</span>
                </div>
              </div>
            </div>

            {/* Bottom Info details */}
            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
              <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200 mb-1">
                <span>Fund Gap Pending</span>
                <span>{formatINR(gap)}</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Fiduciary Suggestion: Setting up an automated direct mutual fund mandate compounds faster.
              </p>
            </div>

          </div>

          {/* Calculations & Charts Display */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Live Result Metrics Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-5 text-left">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-bold">Target Completion Date</span>
                <span className="text-xl sm:text-2xl font-extrabold text-slate-900 block mt-1 dark:text-white">{completionDate}</span>
                <span className="text-[10px] text-slate-400 mt-1 block">Timeline: {years} years to build.</span>
              </div>
              <div className="glass-card rounded-2xl p-5 text-left border-l-4" style={{ borderLeftColor: activeGoal?.color || '#2563EB' }}>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-bold">Required Monthly SIP</span>
                <span className="text-xl sm:text-2xl font-extrabold text-[#2563EB] dark:text-[#38BDF8] block mt-1">{formatINR(requiredSIP)}</span>
                <span className="text-[10px] text-emerald-500 font-bold mt-1 block flex items-center">
                  At {expectedRate}% expected returns
                </span>
              </div>
            </div>

            {/* Projected Area Chart */}
            <div className="glass-card rounded-3xl p-5 md:p-6 text-left flex-grow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">GROWTH TIMELINE FORECAST</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">Tejas Direct vs Traditional Accounts</span>
                </div>
                {/* Chart Legends */}
                <div className="flex items-center space-x-3 text-[10px] font-bold">
                  <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-[#2563EB] mr-1.5" /> Tejas Direct</span>
                  <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-slate-400 mr-1.5" /> FD Savings (5.2%)</span>
                </div>
              </div>

              {/* Responsive Graph Container */}
              <div className="h-60 w-full text-[10px] font-bold text-slate-500">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTejasGoals" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.18}/>
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorFDGoals" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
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
                    <Area type="monotone" dataKey="Tejas Wealth Portfolios" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorTejasGoals)" />
                    <Area type="monotone" dataKey="Traditional Savings" stroke="#94a3b8" strokeWidth={1} fillOpacity={1} fill="url(#colorFDGoals)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Callout */}
              <div className="mt-4 p-4.5 rounded-2xl bg-blue-50/70 border border-blue-100/50 text-[11px] text-slate-600 text-left dark:bg-blue-950/20 dark:border-blue-900/30 dark:text-slate-350">
                🚀 <strong>Compounding Advantage:</strong> In {years} years, allocating monthly compounding through a Tejas direct equity portfolio earns you <span className="text-[#10B981] font-bold">
                  {formatINR(compoundingBonus)}
                </span> extra wealth compared to standard bank term-deposits!
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default GoalBasedInvesting;
