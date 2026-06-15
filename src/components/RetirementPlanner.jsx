import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { FiSliders, FiArrowLeft, FiShield } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const RetirementPlanner = () => {
  const { formatINR } = useFinance();
  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(60);
  const [lifeExpectancy, setLifeExpectancy] = useState(80);
  const [expenses, setExpenses] = useState(50000);
  const [inflation, setInflation] = useState(6);
  const [preRate, setPreRate] = useState(12);
  const [postRate, setPostRate] = useState(8);

  const yearsToRetire = Math.max(1, retireAge - currentAge);
  const retirementYears = Math.max(1, lifeExpectancy - retireAge);

  // Math: Inflation-adjusted expense at first retirement year
  const futureMonthlyExpense = expenses * Math.pow(1 + inflation / 100, yearsToRetire);

  // Math: Corpus needed at retirement day (Annuity with inflation adjustment post-retirement)
  // Real return post-retirement (adjusted for inflation)
  const realPostRate = ((1 + postRate / 100) / (1 + inflation / 100)) - 1;
  
  const monthlyRealPostRate = realPostRate / 12;
  const totalMonthsPost = retirementYears * 12;
  
  const requiredCorpus = monthlyRealPostRate > 0
    ? futureMonthlyExpense * ((1 - Math.pow(1 + monthlyRealPostRate, -totalMonthsPost)) / monthlyRealPostRate)
    : futureMonthlyExpense * totalMonthsPost;

  // Pre-retirement monthly SIP required to reach requiredCorpus
  const i = preRate / 100 / 12;
  const n = yearsToRetire * 12;
  const requiredSIP = i > 0 && n > 0
    ? requiredCorpus * i / ((Math.pow(1 + i, n) - 1) * (1 + i))
    : requiredCorpus / n;

  // Generate wealth build-up chart
  const generateChartData = () => {
    const data = [];
    const monthlyRate = preRate / 100 / 12;
    data.push({ year: 'Now', Value: 0, Target: requiredCorpus });

    for (let yr = 1; yr <= yearsToRetire; yr++) {
      const totalVal = requiredSIP * ((Math.pow(1 + monthlyRate, yr * 12) - 1) / monthlyRate) * (1 + monthlyRate);
      data.push({
        year: `Age ${currentAge + yr}`,
        Value: Math.round(totalVal),
        Target: Math.round(requiredCorpus)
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
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-950 border border-white/10 text-[#c084fc]">
              <FiShield className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Retirement Planner</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Corpus & Payout Calculator</p>
            </div>
          </div>

          {/* Age Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-slate-400 mb-1">Current Age</label>
              <input
                type="number"
                min={18}
                max={retireAge - 1}
                value={currentAge}
                onChange={(e) => setCurrentAge(Math.min(retireAge - 1, Math.max(18, Number(e.target.value))))}
                className="w-full glass-input text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-slate-400 mb-1">Retirement Age</label>
              <input
                type="number"
                min={currentAge + 1}
                max={lifeExpectancy - 1}
                value={retireAge}
                onChange={(e) => setRetireAge(Math.min(lifeExpectancy - 1, Math.max(currentAge + 1, Number(e.target.value))))}
                className="w-full glass-input text-xs"
              />
            </div>
          </div>

          {/* Life Expectancy input */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Life Expectancy</span>
              <span className="text-white font-bold">{lifeExpectancy} Years</span>
            </div>
            <input
              type="range"
              min={retireAge + 1}
              max={100}
              step={1}
              value={lifeExpectancy}
              onChange={(e) => setLifeExpectancy(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#c084fc]"
            />
          </div>

          {/* Expenses Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Today's Monthly Expenses</span>
              <span className="text-white font-bold">{formatINR(expenses)}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={1000000}
              step={5000}
              value={expenses}
              onChange={(e) => setExpenses(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹5,000</span>
              <span>₹10 Lakhs</span>
            </div>
          </div>

          {/* Inflation Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Target Annual Inflation</span>
              <span className="text-white font-bold">{inflation}%</span>
            </div>
            <input
              type="range"
              min={2}
              max={12}
              step={0.5}
              value={inflation}
              onChange={(e) => setInflation(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#fb7185]"
            />
          </div>

          {/* Expected returns sliders */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-slate-400 mb-1">Pre-Retire Return %</label>
              <input
                type="number"
                min={4}
                max={25}
                value={preRate}
                onChange={(e) => setPreRate(Number(e.target.value))}
                className="w-full glass-input text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-slate-400 mb-1">Post-Retire Return %</label>
              <input
                type="number"
                min={3}
                max={15}
                value={postRate}
                onChange={(e) => setPostRate(Number(e.target.value))}
                className="w-full glass-input text-xs"
              />
            </div>
          </div>

        </div>

        {/* Right Column: Visual Calculations & Charts */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          {/* Results Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl border border-white/5 p-4 text-left bg-slate-900/10">
              <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Retirement Expense</span>
              <span className="text-sm font-bold text-rose-400 block mt-1">{formatINR(futureMonthlyExpense)} / mo</span>
              <span className="text-[8px] text-slate-500 mt-1 block">Inflation adjusted at Age {retireAge}</span>
            </div>
            <div className="glass-card rounded-xl border border-white/5 p-4 text-left bg-slate-900/10">
              <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Target Nest Egg Needed</span>
              <span className="text-sm font-bold text-white block mt-1">{formatINR(requiredCorpus)}</span>
              <span className="text-[8px] text-slate-500 mt-1 block">To sustain you for {retirementYears} years</span>
            </div>
            <div className="glass-card rounded-xl border border-[#00D4FF]/25 p-4 text-left bg-slate-900/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-gradient-to-b from-[#00D4FF] to-[#00C853]"></div>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Required Monthly SIP</span>
              <span className="text-sm font-bold text-[#00D4FF] block mt-1">{formatINR(requiredSIP)}</span>
              <span className="text-[8px] text-[#00C853] font-semibold mt-1 block">SIP for the next {yearsToRetire} years</span>
            </div>
          </div>

          {/* Main Growth Area Chart */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">PRE-RETIREMENT WEALTH ACCUMULATION PATHWAY</span>
            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRetire" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c084fc" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#c084fc" stopOpacity={0}/>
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
                    itemStyle={{ color: '#c084fc' }}
                    formatter={(v) => [formatINR(v), null]}
                  />
                  <Area type="monotone" dataKey="Value" stroke="#c084fc" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRetire)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 p-3 rounded-lg bg-[#c084fc]/5 border border-[#c084fc]/10 text-[10px] text-slate-400 text-left">
              💡 <span className="text-white font-semibold">Advisory Guideline:</span> This planner assumes you draw down post-retirement using an automated Systematic Withdrawal Plan (SWP) from debt mutual funds, which is highly tax-efficient compared to annuities.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default RetirementPlanner;
