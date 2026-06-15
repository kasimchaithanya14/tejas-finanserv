import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';
import AnimatedCounter from './AnimatedCounter';
import { useFinance } from '../context/FinanceContext';

const Hero = () => {
  const { setShowQuiz } = useFinance();

  // Floating stats cards data
  const floatStats = [
    { title: "Assets Managed", val: "500", prefix: "₹", suffix: "Cr+", pos: "top-[10%] left-[-5%]", color: "#2563EB", delay: 0 },
    { title: "Happy Families", val: "10000", prefix: "", suffix: "+", pos: "top-[45%] right-[-10%]", color: "#10B981", delay: 0.5 },
    { title: "Experience", val: "15", prefix: "", suffix: "+ Years", pos: "bottom-[10%] left-[5%]", color: "#FBBF24", delay: 1 },
    { title: "Satisfaction", val: "98", prefix: "", suffix: "%", pos: "top-[80%] left-[50%] -translate-x-1/2", color: "#38BDF8", delay: 1.5 }
  ];

  return (
    <section className="relative z-10 min-h-[90vh] flex items-center pt-8 pb-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Apple/Stripe Typography (Col-6) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col space-y-6 text-left"
          >
            {/* Tagline */}
            <div className="inline-flex items-center space-x-2 rounded-full border border-slate-200/50 bg-white/70 backdrop-blur-md px-3.5 py-1.5 text-xs text-[#2563EB] w-fit shadow-sm dark:bg-slate-900/50 dark:border-white/5 dark:text-[#38BDF8]">
              <FiShield className="h-4 w-4 text-[#FBBF24]" />
              <span className="font-bold uppercase tracking-wider">SEBI Registered Fiduciary Advisor</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight font-display text-slate-900 dark:text-white">
              Build Wealth. <br />
              Achieve Dreams. <br />
              <span className="bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#10B981] bg-clip-text text-transparent glow-text">
                Secure Your Future.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
              India's trusted financial partner for Mutual Funds, SIPs, Insurance, Retirement Planning, and custom Wealth Creation. Direct, low-fee models built entirely on fiduciary integrity.
            </p>

            {/* Micro checks */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {['Direct Mutual Funds', 'Inflation-Indexed SIPs', 'Zero Commission Plans', 'Objective Advisory'].map((feat, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-400">
                  <FiCheckCircle className="h-4.5 w-4.5 text-[#10B981] flex-shrink-0" />
                  <span className="font-medium">{feat}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/calculators"
                className="glow-btn flex items-center justify-center space-x-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#10B981] px-8 py-4 text-sm font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] hover:shadow-[0_4px_20px_rgba(37,99,235,0.4)]"
              >
                <span>Start Your Investment Journey</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
              
              <button
                onClick={() => setShowQuiz(true)}
                className="flex items-center justify-center space-x-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all dark:border-white/5 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Take Investment Quiz</span>
              </button>
            </div>

          </motion.div>

          {/* Right Column - Glowing Mesh & Floating Stats Cards (Col-6) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 relative h-[450px] lg:h-[550px] flex items-center justify-center"
          >
            {/* Visual Vector Compounding Core */}
            <div className="relative w-72 h-72 rounded-full bg-gradient-to-tr from-[#2563EB]/15 to-[#38BDF8]/10 flex items-center justify-center shadow-inner animate-pulse">
              
              {/* Central Shield logo visual */}
              <div className="w-48 h-48 rounded-full bg-white dark:bg-slate-900 shadow-2xl border border-slate-200/50 dark:border-white/5 flex flex-col items-center justify-center p-6 relative">
                <FiTrendingUp className="text-[#2563EB] h-12 w-12 dark:text-[#38BDF8] mb-2" />
                <span className="text-md font-extrabold text-slate-900 dark:text-white font-display uppercase tracking-widest">TEJAS</span>
                <span className="text-[8px] text-slate-400 uppercase tracking-widest mt-0.5">Fiduciary Standard</span>
              </div>

              {/* Orbital circles mapping the 4 personas */}
              <div className="absolute inset-0 border border-slate-200/20 rounded-full scale-110 animate-spin" style={{ animationDuration: '30s' }}></div>
              <div className="absolute inset-0 border border-dashed border-[#2563EB]/10 rounded-full scale-125 animate-spin" style={{ animationDuration: '40s' }}></div>
            </div>

            {/* Floating statistical Cards */}
            {floatStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ y: 0 }}
                animate={{
                  y: [0, -12, 0],
                  x: [0, i % 2 === 0 ? 5 : -5, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  delay: stat.delay,
                  ease: "easeInOut"
                }}
                className={`absolute ${stat.pos} glass-card rounded-2xl border border-slate-200/80 p-4 shadow-xl dark:border-white/5 min-w-[170px] text-left z-20`}
              >
                {/* Accent glow line */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl" style={{ backgroundColor: stat.color }}></div>
                
                <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display block">
                  <AnimatedCounter value={stat.val} prefix={stat.prefix} suffix={stat.suffix} />
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider mt-1 block">{stat.title}</span>
              </motion.div>
            ))}

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
