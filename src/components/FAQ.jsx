import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiHelpCircle } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const faqs = [
  {
    question: "Is Tejas Financial Services registered with SEBI?",
    answer: "Yes, Tejas Financial Services operates in strict alignment with the Securities and Exchange Board of India (SEBI) guidelines. Our team is fully certified and operates under an absolute fiduciary duty, putting client protection and interest first."
  },
  {
    question: "How is Tejas different from traditional bank wealth managers?",
    answer: "Traditional banks operate as 'distributors' and make money off commissions embedded inside regular plans (typically 1% to 1.5% annually). Tejas is a fiduciary planner recommending only Direct Plans. Direct plans bypass agent commission margins, boosting your compounding wealth by lakhs."
  },
  {
    question: "What is the difference between Direct and Regular Mutual Funds?",
    answer: "Regular mutual funds include an embedded commission paid to traditional distributors or brokers every year. Direct plans have zero commission. By eliminating middleman fees, direct mutual funds compound faster and compound 100% of your capital."
  },
  {
    question: "How secure are my transactions on the Tejas platform?",
    answer: "Highly secure. We utilize bank-grade encryption matching strict security certifications. Furthermore, your money is sent directly to registered asset management companies (AMCs) or standard custodians; we never touch or hold client funds directly."
  },
  {
    question: "How do you calculate goal planning and inflation tracking?",
    answer: "All our planners (Retirement, Children Education, Marriage) incorporate historic and targeted inflation indexes (standard 6-7% for India). This guarantees that your future funding goal corresponds to actual real-world purchasing power."
  },
  {
    question: "What onboarding documentations are required to start investing?",
    answer: "Under SEBI mandates, Indian citizens require a valid PAN Card, Aadhaar Card, active bank account details, and a verified KYC. The onboarding and KYC verification process is entirely digital and can be completed in minutes."
  }
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0); // keep first open by default
  const { theme } = useFinance();

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="relative z-10 py-24 bg-slate-50/30 dark:bg-slate-900/10 border-b border-slate-200/60 dark:border-white/5 transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8] flex items-center justify-center">
            <FiHelpCircle className="mr-1.5" /> COMMON FAQS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 font-display text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Have questions about SEBI rules, direct plans, advisory structures, or security? We believe in absolute transparency. Explore answers below.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 text-left">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className="rounded-3xl glass-card overflow-hidden"
              >
                {/* Header button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="flex items-center justify-between w-full p-5 text-sm md:text-base font-bold text-slate-900 hover:bg-slate-50 dark:text-white dark:hover:bg-slate-800 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="pr-4 font-display leading-tight">{faq.question}</span>
                  <div className={`h-8 w-8 shrink-0 flex items-center justify-center rounded-lg bg-slate-50 border border-slate-200 text-slate-500 transition-transform dark:bg-slate-950 dark:border-white/10 dark:text-slate-400 ${isOpen ? 'rotate-180 text-[#2563EB] dark:text-[#38BDF8]' : ''}`}>
                    {isOpen ? <FiMinus className="h-4 w-4" /> : <FiPlus className="h-4 w-4" />}
                  </div>
                </button>

                {/* Animated Answer panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-slate-100 text-xs md:text-sm text-slate-550 leading-relaxed dark:border-slate-800 dark:text-slate-400">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
