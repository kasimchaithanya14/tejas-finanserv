import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiTrendingUp, 
  FiShield, 
  FiActivity, 
  FiTrendingDown, 
  FiLayers, 
  FiCpu, 
  FiAward, 
  FiTarget 
} from 'react-icons/fi';

const servicesList = [
  {
    icon: FiTrendingUp,
    title: "Mutual Funds",
    desc: "Tailored portfolio configurations with zero-commission direct mutual fund architecture.",
    path: "/mutual-funds",
    color: "#2563EB"
  },
  {
    icon: FiShield,
    title: "Insurance Planning",
    desc: "Robust term life and comprehensive medical cover setups to safeguard family assets.",
    path: "/insurance",
    color: "#FBBF24"
  },
  {
    icon: FiActivity,
    title: "Retirement Planning",
    desc: "Inflation-proof wealth pools structured for immediate, stress-free post-retirement income.",
    path: "/retirement",
    color: "#10B981"
  },
  {
    icon: FiTrendingDown,
    title: "Tax Saving",
    desc: "Smart allocations across ELSS, PPF, and tax exemptions under new vs old Indian tax regimes.",
    path: "/calculators",
    color: "#8B5CF6"
  },
  {
    icon: FiLayers,
    title: "Portfolio Management",
    desc: "Expert tactical rebalancing and asset allocation tailored to dynamic market opportunities.",
    path: "/services",
    color: "#F43F5E"
  },
  {
    icon: FiCpu,
    title: "Wealth Advisory",
    desc: "Fiduciary consulting, cash flow analysis, and customized multi-generation wealth creation.",
    path: "/services",
    color: "#EC4899"
  },
  {
    icon: FiAward,
    title: "Children Education",
    desc: "Targeted educational wealth pools computed against local and international education inflation.",
    path: "/services",
    color: "#06B6D4"
  },
  {
    icon: FiTarget,
    title: "Goal-Based Investing",
    desc: "Direct linking of specific financial milestones (home, marriage, car) to automated SIP trackers.",
    path: "/services",
    color: "#F97316"
  }
];

// Custom 3D Tilt Card Component
const TiltCard = ({ item, index }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Rotation coefficients (max 10 degrees)
    const rX = -(mouseY / (height / 2)) * 10;
    const rY = (mouseX / (width / 2)) * 10;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        rotateX: rotateX,
        rotateY: rotateY,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.05, 
        duration: 0.5,
        type: 'spring',
        stiffness: 150,
        damping: 15
      }}
      className="glass-card flex flex-col p-6 rounded-3xl relative overflow-hidden group cursor-pointer h-full"
    >
      {/* Glow highlight on hover */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-15 transition-opacity duration-300 pointer-events-none blur-2xl rounded-3xl"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${item.color}, transparent 60%)`
        }}
      ></div>

      {/* Service Icon with Glow */}
      <div 
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 mb-5 text-lg transition-transform group-hover:scale-105 dark:bg-slate-950 dark:border-white/10"
        style={{ color: item.color }}
      >
        <item.icon className="h-5.5 w-5.5" />
      </div>

      {/* Details */}
      <h3 className="text-sm font-extrabold text-slate-900 mb-2 font-display text-left dark:text-white sm:text-base">
        {item.title}
      </h3>
      <p className="text-xs text-slate-500 leading-relaxed text-left flex-grow mb-6 dark:text-slate-400 font-medium">
        {item.desc}
      </p>

      {/* Link action */}
      <Link 
        to={item.path}
        className="flex items-center text-xs font-bold hover:underline mt-auto text-left cursor-pointer"
        style={{ color: item.color }}
      >
        <span>Explore Plan</span>
        <span className="ml-1.5 transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section className="relative z-10 py-24 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]"
          >
            ADVISORY CAPABILITIES
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold mt-2 font-display text-slate-900 dark:text-white tracking-tight"
          >
            Tailored Financial Solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed max-w-xl mx-auto dark:text-slate-400 font-medium"
          >
            From milestone planning to tax compliance architectures, our SEBI-registered services are fully independent, direct, and custom-mapped to your individual financial risk profile.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesList.map((service, index) => (
            <TiltCard key={index} item={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
