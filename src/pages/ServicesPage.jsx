import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiPhoneCall, FiLayers } from 'react-icons/fi';
import Services from '../components/Services';

const ServicesPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="relative z-10"
    >
      {/* Banner Philosophy Card */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 text-left">
        <div className="rounded-3xl glass-card p-8 md:p-12 mb-6 relative overflow-hidden shadow-md">
          <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-[#10B981]/5 rounded-full blur-3xl"></div>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] flex items-center mb-3">
              <FiLayers className="mr-1.5" /> FIDUCIARY WEALTH SOLUTIONS
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display dark:text-white">
              Wealth Services Catalog
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed dark:text-slate-400 font-medium">
              Explore professional direct portfolio engineering. Mapped specifically for capital preservation, tax optimization, and long-term milestone compounding in India.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid Component */}
      <Services />

      {/* Detailed Auditing Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 text-left">
        <div className="glass-card rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display mb-4 dark:text-white tracking-tight">Request a Complete Portfolio Health Audit</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 dark:text-slate-400">
              Already have existing investments? Our analysts will execute a complimentary structural review of your current portfolios to identify hidden distributor commissions, high-expense ratios, and low-performing assets.
            </p>
            
            <div className="space-y-3.5 mb-6">
              {[
                "Identify and flag high-commission regular mutual fund plans",
                "Analyze overlapping and redundant sectoral fund exposure",
                "Calibrate tax inefficiencies and optimize LTCG/STCG schedules",
                "Realign overall assets to match your current risk profile"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-slate-650 dark:text-slate-350">
                  <FiCheckCircle className="text-[#10B981] h-4.5 w-4.5 flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#10B981] px-6 py-3.5 text-xs font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.2)] hover:shadow-lg transition-shadow cursor-pointer"
            >
              <FiPhoneCall className="h-4 w-4" />
              <span>Book Fiduciary Portfolio Audit</span>
            </Link>
          </div>

          <div className="hidden lg:block relative p-5 bg-slate-50 border border-slate-200 rounded-2xl dark:bg-slate-950 dark:border-white/5">
            {/* Visual presentation representing a digital PDF report */}
            <div className="flex justify-between items-center pb-3 border-b border-slate-200 mb-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold dark:border-white/5">
              <span>Tejas Portfolio Report</span>
              <span className="text-[#10B981] font-bold">Confidential</span>
            </div>
            
            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Active Commissions Discovered:</span>
                <span className="text-rose-500 font-extrabold">₹12,450 / Year</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden dark:bg-slate-800">
                <div className="h-full bg-rose-450 w-[65%]" />
              </div>

              <div className="flex justify-between items-center text-xs pt-2">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Direct Plan Restructuring Uplift:</span>
                <span className="text-[#10B981] font-extrabold">₹2,84,000 extra in 15 yrs</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden dark:bg-slate-800">
                <div className="h-full bg-[#10B981] w-[85%]" />
              </div>

              <div className="flex justify-between items-center text-xs pt-2">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Sectoral Redundancies:</span>
                <span className="text-[#FBBF24] font-extrabold">4 overlapping funds flagged</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ServicesPage;
