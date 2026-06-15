import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar, FiAward } from 'react-icons/fi';

const testimonials = [
  {
    id: 1,
    name: "Vikram Malhotra",
    role: "Senior Director, IT Services",
    milestone: "Early Retirement Corpus Mapped",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    text: "Working with Tejas was an absolute game changer. They restructured my scattered mutual fund portfolio, shifting me to direct plans which immediately cut out distribution commissions. My retirement compounding is now on autopilot.",
    rating: 5
  },
  {
    id: 2,
    name: "Dr. Anjali Mehta",
    role: "Associate Professor & Researcher",
    milestone: "Children Education Fund Consolidated",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
    text: "I was highly skeptical about financial planning until I utilized their Children Education planner. The mathematical indexing of inflation gave me an exact target monthly SIP. Their advisor's guidance was completely honest and research-driven.",
    rating: 5
  },
  {
    id: 3,
    name: "Rahul & Sneha Nair",
    role: "Co-founders, Design Studio",
    milestone: "First Commercial Office Purchased",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120",
    text: "Their goal-based portfolio rebalancing model saved us over ₹3.5 Lakhs in capital gains taxes. Having a SEBI-registered advisor who doesn't push high-commission insurance schemes is a breath of fresh air in India.",
    rating: 5
  }
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000); // 6 seconds auto-slide
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[active];

  return (
    <section className="relative z-10 py-20 bg-slate-900/10 border-b border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#00C853]">CLIENT SUCCESS STORIES</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-display">Backed By 10,000+ Happy Journeys</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-4 leading-relaxed">
            Real clients, verified wealth achievements, and independent advisory outcomes. Discover how Tejas Indian Financial Services guides wealth with fiduciary confidence.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35 }}
              className="glass-card rounded-3xl border border-white/10 p-8 md:p-12 text-left relative bg-slate-900/40"
            >
              {/* Highlight Badge */}
              <div className="absolute top-4 right-8 hidden sm:flex items-center space-x-1.5 rounded-full bg-[#00C853]/15 text-[#00C853] text-[9px] font-bold py-1 px-3 border border-[#00C853]/20">
                <FiAward className="h-3 w-3" />
                <span>{current.milestone}</span>
              </div>

              {/* Quotes decoration */}
              <span className="text-6xl text-slate-700/20 absolute top-4 left-6 select-none font-serif leading-none">“</span>

              {/* Testimonial rating and text */}
              <div className="flex space-x-1 mb-5">
                {[...Array(current.rating)].map((_, i) => (
                  <FiStar key={i} className="h-4 w-4 fill-[#F5B942] text-[#F5B942]" />
                ))}
              </div>

              <p className="text-sm md:text-base text-slate-200 leading-relaxed relative z-10 mb-8 italic">
                "{current.text}"
              </p>

              {/* Author Profile */}
              <div className="flex items-center space-x-4">
                <img
                  src={current.photo}
                  alt={current.name}
                  className="h-12 w-12 rounded-full border border-white/15 object-cover"
                />
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold text-white font-display">{current.name}</span>
                  <span className="text-[10px] text-slate-400 mt-0.5">{current.role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 border border-white/10 text-white hover:bg-slate-900 transition-colors"
              aria-label="Previous review"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 border border-white/10 text-white hover:bg-slate-900 transition-colors"
              aria-label="Next review"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
