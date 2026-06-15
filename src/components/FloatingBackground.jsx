import React from 'react';
import { motion } from 'framer-motion';

const FloatingBackground = () => {
  // Generate random particles
  const particles = [
    { text: '₹', size: 'text-2xl', top: '15%', left: '10%', duration: 15, delay: 0 },
    { text: '%', size: 'text-xl', top: '25%', left: '80%', duration: 18, delay: 1 },
    { text: '📈', size: 'text-3xl', top: '70%', left: '15%', duration: 22, delay: 2 },
    { text: '₹', size: 'text-lg', top: '80%', left: '75%', duration: 14, delay: 4 },
    { text: '📊', size: 'text-2xl', top: '45%', left: '85%', duration: 20, delay: 3 },
    { text: '💎', size: 'text-xl', top: '60%', left: '8%', duration: 16, delay: 5 },
    { text: '+', size: 'text-2xl', top: '10%', left: '50%', duration: 12, delay: 2 },
    { text: '🛡️', size: 'text-2xl', top: '85%', left: '45%', duration: 25, delay: 0 },
  ];

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#f8fafc] dark:bg-[#090d16] transition-colors duration-300">
      {/* Stripe-like Gradient Mesh Overlay */}
      <div className="absolute inset-0 bg-grid-overlay opacity-30 dark:opacity-20"></div>

      {/* Moving Glowing Orbs (Stripe/Groww inspired) */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-tr from-[#2563EB]/8 to-[#38BDF8]/4 blur-[130px] dark:from-[#2563EB]/15 dark:to-transparent"
      ></motion.div>

      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.9, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-br from-[#10B981]/5 to-[#FBBF24]/3 blur-[140px] dark:from-[#10B981]/10 dark:to-transparent"
      ></motion.div>

      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 25, -25, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[25%] right-[15%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-l from-[#38BDF8]/6 to-transparent blur-[120px] dark:from-[#38BDF8]/10"
      ></motion.div>

      {/* Interactive Floating Financial Particles */}
      {particles.map((p, idx) => (
        <motion.div
          key={idx}
          className={`absolute ${p.size} font-bold text-[#2563EB]/10 dark:text-slate-600/30 select-none hidden md:block`}
          style={{ top: p.top, left: p.left }}
          animate={{
            y: [0, -35, 0],
            x: [0, 12, 0],
            rotate: [0, 360],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut"
          }}
        >
          {p.text}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingBackground;
