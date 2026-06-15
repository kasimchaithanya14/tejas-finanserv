import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiArrowRight, FiPercent, FiCalendar, FiSliders } from 'react-icons/fi';
import Hero from '../components/Hero';
import TrustIndicators from '../components/TrustIndicators';
import WealthJourney from '../components/WealthJourney';
import GoalBasedInvesting from '../components/GoalBasedInvesting';
import PortfolioAnalytics from '../components/PortfolioAnalytics';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import ContactSection from '../components/ContactSection';
import { useFinance } from '../context/FinanceContext';

const Home = () => {
  const { formatINR } = useFinance();

  // Top calculators to show as a quick hub preview on landing page
  const calculatorPreviews = [
    { title: "SIP Calculator", desc: "Project compounding monthly savings.", path: "/calculators/sip", icon: FiTrendingUp, color: "#2563EB" },
    { title: "Lumpsum Plan", desc: "Map returns on one-time capital growth.", path: "/calculators/lumpsum", icon: FiTrendingUp, color: "#FBBF24" },
    { title: "EMI Estimator", desc: "Compute loan monthly installments.", path: "/calculators/emi", icon: FiCalendar, color: "#10B981" },
    { title: "Retirement Planner", desc: "Compute inflation-proof retirement pools.", path: "/calculators/retirement", icon: FiSliders, color: "#8B5CF6" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="relative w-full"
    >
      {/* SECTION 1 — PREMIUM HERO */}
      <Hero />

      {/* SECTION 2 — TRUST TICKER */}
      <TrustIndicators />

      {/* SECTION 3 — WEALTH ROADMAP TIMELINE */}
      <WealthJourney />

      {/* SECTION 4 — FINANCIAL CALCULATORS HUB PREVIEW */}
      <section className="relative z-10 py-20 bg-slate-50/25 dark:bg-slate-900/5 border-y border-slate-200/50 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">
                FINANCIAL PLANNERS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 font-display text-slate-900 dark:text-white tracking-tight">Calculators Hub</h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-semibold">
                Project return timelines, analyze amortizations, and estimate taxes in real-time. Try our core planners below, or explore our complete 20-tool catalog.
              </p>
            </div>
            
            <Link
              to="/calculators"
              className="mt-6 md:mt-0 flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-all shadow-[0_4px_14px_rgba(37,99,235,0.2)] hover:shadow-lg whitespace-nowrap cursor-pointer"
            >
              <span>Explore All 20 Planners</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Grid list of top previews */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {calculatorPreviews.map((calc, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                className="glass-card flex flex-col p-6 rounded-3xl relative overflow-hidden group text-left"
              >
                {/* Accent glow on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none blur-2xl rounded-3xl"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${calc.color}, transparent 60%)`
                  }}
                ></div>

                <div 
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 mb-4 transition-transform group-hover:scale-105 dark:bg-slate-950 dark:border-white/10"
                  style={{ color: calc.color }}
                >
                  <calc.icon className="h-5 w-5" />
                </div>

                <h3 className="text-sm font-bold text-slate-900 mb-2 font-display dark:text-white">
                  {calc.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed flex-grow mb-5 dark:text-slate-400">
                  {calc.desc}
                </p>

                <Link
                  to={calc.path}
                  className="flex items-center text-xs font-bold hover:underline mt-auto cursor-pointer"
                  style={{ color: calc.color }}
                >
                  <span>Calibrate Now</span>
                  <span className="ml-1.5 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5 — GOAL BASED INVESTING */}
      <GoalBasedInvesting />

      {/* SECTION 6 — PORTFOLIO ANALYTICS */}
      <PortfolioAnalytics />

      {/* SECTION 7 — WHY CHOOSE US */}
      <WhyChooseUs />

      {/* SECTION 8 — CLIENT TESTIMONIALS */}
      <Testimonials />

      {/* SECTION 9 — FAQ ACCORDION */}
      <FAQ />

      {/* SECTION 10 — CONTACT FORM & MAPS */}
      <ContactSection />
    </motion.div>
  );
};

export default Home;
