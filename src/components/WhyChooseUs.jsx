import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiUserCheck, 
  FiSearch, 
  FiPercent, 
  FiTarget, 
  FiLock, 
  FiCompass 
} from 'react-icons/fi';

const features = [
  {
    icon: FiUserCheck,
    title: "SEBI Registered Advisory",
    desc: "Direct wealth guidance bound strictly to SEBI fiduciary rules. Your interest is our only mandate.",
    color: "#2563EB" // Royal Blue
  },
  {
    icon: FiSearch,
    title: "Research-Driven Scanning",
    desc: "Algorithmic mutual fund scanning and global macro assessment to select high-performing assets.",
    color: "#38BDF8" // Sky Blue
  },
  {
    icon: FiPercent,
    title: "Zero Commissions, Zero Kickbacks",
    desc: "100% independent fee-only advice. No distribution fees, no conflict of interest.",
    color: "#10B981" // Emerald Green
  },
  {
    icon: FiTarget,
    title: "Goal-Based Execution",
    desc: "Every systematic investment is mapped directly to a tangible life milestone you specify.",
    color: "#FBBF24" // Golden Accent
  },
  {
    icon: FiLock,
    title: "Bank-Grade Secure Platform",
    desc: "Industry-standard transaction encryption keeping your funds secure and directly routed.",
    color: "#F43F5E" // Soft Coral
  },
  {
    icon: FiCompass,
    title: "Family Financial Planning",
    desc: "Unified roadmap combining tax audits, retirement buckets, and child growth pools.",
    color: "#8B5CF6" // Violet
  }
];

const WhyChooseUs = () => {
  return (
    <section className="relative z-10 py-24 bg-slate-50/30 dark:bg-slate-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">
            THE TRUST PLATFORM
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 font-display text-slate-900 dark:text-white tracking-tight">
            Why People Trust Us
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed max-w-2xl mx-auto">
            Unlike traditional brokers who earn commissions from high-expense products, we align strictly with your net worth growth. Zero conflicts, transparent advisory, and proven fiduciary care.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="glass-card flex flex-col p-6 rounded-3xl relative overflow-hidden group text-left"
            >
              {/* Soft glow in corner */}
              <div 
                className="absolute top-0 right-0 w-28 h-28 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-15 transition-opacity duration-300 pointer-events-none blur-3xl rounded-full"
                style={{
                  background: `radial-gradient(circle, ${feat.color}, transparent 65%)`
                }}
              ></div>

              {/* Glowing Icon Container */}
              <div 
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm mb-6 transition-transform group-hover:scale-105 dark:bg-slate-950 dark:border-white/10"
                style={{ color: feat.color }}
              >
                <feat.icon className="h-5.5 w-5.5" />
              </div>

              {/* Meta */}
              <h3 className="text-sm font-bold text-slate-900 mb-2.5 font-display dark:text-white sm:text-base">
                {feat.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
