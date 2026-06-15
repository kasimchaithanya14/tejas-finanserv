import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { FiCalendar, FiArrowLeft, FiPieChart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';

const PersonalLoanCalculator = () => {
  const { formatINR, calculateEMI } = useFinance();
  const [loanAmount, setLoanAmount] = useState(500000);
  const [rate, setRate] = useState(13.5);
  const [years, setYears] = useState(3);

  const { monthlyEMI, totalInterest, totalAmount, amortization } = calculateEMI(loanAmount, rate, years * 12);

  const pieData = [
    { name: 'Personal Loan Principal', value: Math.round(loanAmount), color: '#1B263B' },
    { name: 'Total Interest', value: Math.round(totalInterest), color: '#F5B942' }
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
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-950 border border-white/10 text-[#F5B942]">
              <FiCalendar className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-display">Personal Loan Calculator</h1>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider">Unsecured Capital Installment planner</p>
            </div>
          </div>

          {/* Loan Amount Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Loan Amount</span>
              <span className="text-white font-bold">{formatINR(loanAmount)}</span>
            </div>
            <input
              type="range"
              min={10000}
              max={2500000}
              step={10000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#F5B942]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>₹10,000</span>
              <span>₹25 Lakhs</span>
            </div>
          </div>

          {/* Interest Rate Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Annual Interest Rate</span>
              <span className="text-white font-bold">{rate}% p.a.</span>
            </div>
            <input
              type="range"
              min={8}
              max={24}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>8%</span>
              <span>24%</span>
            </div>
          </div>

          {/* Loan Tenure Slider */}
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
              <span>Tenure Period</span>
              <span className="text-white font-bold">{years} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={7}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
            />
            <div className="flex justify-between text-[9px] text-slate-500 mt-1">
              <span>1 Year</span>
              <span>7 Years</span>
            </div>
          </div>

          {/* Summary results list */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Monthly EMI:</span>
              <span className="text-sm font-bold text-[#00D4FF]">{formatINR(monthlyEMI)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Total Interest Payable:</span>
              <span className="font-semibold text-white">{formatINR(totalInterest)}</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-dashed border-white/5">
              <span className="text-slate-300 font-bold">Total Repayment Amount:</span>
              <span className="text-lg font-bold text-white font-display">{formatINR(totalAmount)}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Charts & Amortization Schedule */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">
          
          {/* Breakdown Pie Chart Card */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 grid grid-cols-1 md:grid-cols-2 items-center gap-6 text-left">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2">Repayment Proportion</span>
              <h3 className="text-sm font-semibold text-white leading-relaxed mb-4">Principal vs Interest Breakdown</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#1B263B] mr-2" /> Principal
                  </span>
                  <span className="font-bold text-white">
                    {Math.round((loanAmount / totalAmount) * 100) || 0}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-slate-400">
                    <span className="h-2.5 w-2.5 rounded bg-[#F5B942] mr-2" /> Total Interest
                  </span>
                  <span className="font-bold text-[#F5B942]">
                    {Math.round((totalInterest / totalAmount) * 100) || 0}%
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

          {/* Amortization Table */}
          <div className="glass-card rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-900/40 text-left">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-4">AMORTIZATION SCHEDULE (YEARLY SPLITS)</span>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-slate-300">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500 font-semibold uppercase">
                    <th className="pb-3 text-left">Period</th>
                    <th className="pb-3 text-right">Principal Paid</th>
                    <th className="pb-3 text-right">Interest Paid</th>
                    <th className="pb-3 text-right">Remaining Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {amortization.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-950/20">
                      <td className="py-3 font-semibold text-white">{item.period}</td>
                      <td className="py-3 text-right">{formatINR(item.principal)}</td>
                      <td className="py-3 text-right text-[#F5B942]">{formatINR(item.interest)}</td>
                      <td className="py-3 text-right font-medium text-slate-400">{formatINR(item.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PersonalLoanCalculator;
