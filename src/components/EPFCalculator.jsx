import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { FiSliders, FiArrowLeft, FiPercent } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const EPFCalculator = () => {
  const { formatINR } = useFinance();
  const [basicSalary, setBasicSalary] = useState(50000);
  const [currentEPF, setCurrentEPF] = useState(100000);
  const [salaryGrowth, setSalaryGrowth] = useState(6); // 6% annual salary increment
  const [rate, setRate] = useState(8.25); // current EPF rate
  const [years, setYears] = useState(25);

  // Math: EPF accumulation Month-by-Month with Salary Growth
  const calculateEPF = () => {
    let balance = currentEPF;
    let employeeTotal = 0;
    let employerTotal = 0;
    let currentBasic = basicSalary;
    
    for (let yr = 1; yr <= years; yr++) {
      // Calculate monthly contributions for this year basic
      const employeeMonthly = currentBasic * 0.12;
      const employerMonthly = currentBasic * 0.0367; // standard EPF split
      const monthlyTotalContribution = employeeMonthly + employerMonthly;

      // Add monthly contributions and accumulate balance
      for (let m = 1; m <= 12; m++) {
        balance += monthlyTotalContribution;
        employeeTotal += employeeMonthly;
        employerTotal += employerMonthly;
      }

      // Add annual interest compounding
      balance = balance * (1 + rate / 100);

      // Increase basic salary for next year
      currentBasic = currentBasic * (1 + salaryGrowth / 100);
    }

    const totalInvestment = employeeTotal + employerTotal;
    const totalInterest = Math.max(0, balance - totalInvestment - currentEPF);

    return {
      employeeTotal,
      employerTotal,
      totalInvestment,
      totalInterest,
      totalValue: balance
    };
  };

  const { employeeTotal, employerTotal, totalInvestment, totalInterest, totalValue } = calculateEPF();

  const pieData = [
    { name: 'Your Contributions', value: Math.round(employeeTotal), color: '#1B263B' },
    { name: 'Employer Share', value: Math.round(employerTotal), color: '#22d3ee' },
    { name: 'Interest Accrued', value: Math.round(totalInterest), color: '#00C853' }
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
              <FiPercent className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">EPF Calculator</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Employee Provident Fund</p>
            </div>
          </div>

          {/* Basic Monthly Salary Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Basic Monthly Salary + DA</span>
              <span className="text-white font-bold">{formatINR(basicSalary)}</span>
            </div>
            <input
              type="range"
              min={10000}
              max={500000}
              step={5000}
              value={basicSalary}
              onChange={(e) => setBasicSalary(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹10,000</span>
              <span>₹5 Lakhs</span>
            </div>
          </div>

          {/* Current EPF Balance */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Current EPF Balance</span>
              <span className="text-white font-bold">{formatINR(currentEPF)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={5000000}
              step={10000}
              value={currentEPF}
              onChange={(e) => setCurrentEPF(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
          </div>

          {/* Annual Salary Growth Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Annual Basic Salary Increment</span>
              <span className="text-white font-bold">{salaryGrowth}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              step={0.5}
              value={salaryGrowth}
              onChange={(e) => setSalaryGrowth(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>EPF Interest Rate</span>
              <span className="text-white font-bold">{rate}% p.a.</span>
            </div>
            <input
              type="range"
              min={5}
              max={10}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#fb7185]"
            />
          </div>

          {/* Years */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Years to Retirement</span>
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

        </div>

        {/* Right Column: Visual proportion */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center">
          
          <div className="glass-card rounded-3xl border border-white/10 p-6 md:p-8 bg-slate-900/40 grid grid-cols-1 md:grid-cols-2 items-center gap-6 text-left h-full">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2">EPF Maturity Composition</span>
              <h3 className="text-sm font-semibold text-white leading-relaxed mb-4">EPF accumulation details</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#1B263B] mr-2" /> Employee Share (12%)
                  </span>
                  <span className="font-bold text-white">
                    {formatINR(employeeTotal)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#22d3ee] mr-2" /> Employer Share (3.67%)
                  </span>
                  <span className="font-bold text-[#22d3ee]">
                    {formatINR(employerTotal)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#00C853] mr-2" /> Cumulative Interest
                  </span>
                  <span className="font-bold text-[#00C853]">
                    {formatINR(totalInterest)}
                  </span>
                </div>
                <div className="border-t border-white/5 pt-2 flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-bold">Total Epf Nest Egg:</span>
                  <span className="font-bold text-[#00D4FF]">{formatINR(totalValue)}</span>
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

export default EPFCalculator;
