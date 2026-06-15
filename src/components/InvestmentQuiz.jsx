import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiAward, FiArrowRight, FiArrowLeft, FiTrendingUp, FiShield, FiPercent, FiTarget } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const InvestmentQuiz = () => {
  const { showQuiz, setShowQuiz, handleRiskAnswers, riskProfile, formatINR } = useFinance();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!showQuiz) return null;

  const questions = [
    {
      id: 'goal',
      question: 'What is your primary investment goal?',
      description: 'Select the primary milestone you are planning to finance.',
      icon: FiTarget,
      options: [
        { label: 'Retirement & Capital Safety', desc: 'Secure an inflation-proof post-work lifestyle.', scoreValue: 2 },
        { label: 'Child Education & Marriage', desc: 'Provide a secure foundation for family milestones.', scoreValue: 5 },
        { label: 'Tax Saving & ELSS', desc: 'Maximize your Section 80C exemptions efficiently.', scoreValue: 6 },
        { label: 'Long-term Wealth Creation', desc: 'Outpace inflation with aggressive equity growth.', scoreValue: 8 }
      ]
    },
    {
      id: 'duration',
      question: 'What is your investment time horizon?',
      description: 'How long do you intend to keep your money compound invested?',
      icon: FiTrendingUp,
      options: [
        { label: 'Short Term (< 3 Years)', desc: 'Focus on absolute liquidity and zero loss.', scoreValue: 2 },
        { label: 'Medium Term (3 - 7 Years)', desc: 'Balanced growth with mild volatility defense.', scoreValue: 5 },
        { label: 'Long Term (7+ Years)', desc: 'Maximum time horizon to average out market cycles.', scoreValue: 8 }
      ]
    },
    {
      id: 'volatility',
      question: 'How would you react if your portfolio fell 10%?',
      description: 'Evaluate your emotional defense against market corrections.',
      icon: FiShield,
      options: [
        { label: 'Panic & Sell immediately', desc: 'Protect remainder capital from further losses.', scoreValue: 2 },
        { label: 'Hold & Wait for recovery', desc: 'Trust long-term averages to restore index value.', scoreValue: 6 },
        { label: 'Invest more & average costs', desc: 'Buy the dip to leverage cheap cost indices.', scoreValue: 10 }
      ]
    },
    {
      id: 'savings',
      question: 'What is your planned annual savings target?',
      description: 'Amount you are committed to investing each year.',
      icon: FiPercent,
      options: [
        { label: 'Under ₹1 Lakh', desc: 'Starting small with flexible monthly SIPs.', scoreValue: 2 },
        { label: '₹1 Lakh - ₹5 Lakhs', desc: 'Structured wealth planning with tax shelters.', scoreValue: 4 },
        { label: '₹5 Lakhs - ₹10 Lakhs', desc: 'Aggressive multi-goal portfolio construction.', scoreValue: 6 },
        { label: 'Above ₹10 Lakhs', desc: 'High Net-worth advisory & custom direct equity.', scoreValue: 8 }
      ]
    }
  ];

  const handleSelectOption = (scoreValue) => {
    const updatedAnswers = { ...answers, [questions[currentStep].id]: scoreValue };
    setAnswers(updatedAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Calculate total score and submit
      handleRiskAnswers(updatedAnswers);
      setIsSubmitted(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleClose = () => {
    setShowQuiz(false);
    // Reset state after a brief moment
    setTimeout(() => {
      setCurrentStep(0);
      setAnswers({});
      setIsSubmitted(false);
    }, 300);
  };

  const getProfileVisuals = (category) => {
    switch (category) {
      case 'Conservative':
        return {
          color: 'from-amber-500 to-orange-600',
          textColor: 'text-amber-500',
          bgLight: 'bg-amber-50/80 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-900/30',
          allocation: { equity: 20, debt: 80 },
          title: 'Conservative Capital Guard',
          desc: 'Your priority is capital preservation and steady income. We recommend low-expense debt mutual funds, sovereign gold schemes, and safe compounding assets.'
        };
      case 'Aggressive':
        return {
          color: 'from-emerald-500 to-teal-600',
          textColor: 'text-emerald-500',
          bgLight: 'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-900/30',
          allocation: { equity: 80, debt: 20 },
          title: 'Aggressive Wealth Multiplier',
          desc: 'You seek high growth and have excellent volatility tolerance. We recommend a dynamic mix of broad index funds, mid-cap active funds, and international equity with direct 0% broker fees.'
        };
      default: // Moderate
        return {
          color: 'from-[#2563EB] to-[#38BDF8]',
          textColor: 'text-[#2563EB] dark:text-[#38BDF8]',
          bgLight: 'bg-blue-50/80 dark:bg-blue-950/20 border-blue-200/50 dark:border-blue-900/30',
          allocation: { equity: 50, debt: 50 },
          title: 'Moderate Balanced Compounder',
          desc: 'You prefer a steady route with reasonable growth and moderated volatility risk. We recommend a 50/50 balanced hybrid asset allocation to shield capital while capturing index rallies.'
        };
    }
  };

  const currentQ = questions[currentStep];
  const progressPercent = ((currentStep + 1) / questions.length) * 100;
  const currentRiskVisuals = getProfileVisuals(riskProfile.category);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glass blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        />

        {/* Modal Main container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-2xl transition-colors dark:border-slate-800 dark:bg-slate-900/95 sm:p-8"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] text-white">
                <FiAward className="h-4.5 w-4.5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-display sm:text-lg">
                Investor Profiler Onboarding
              </h2>
            </div>
            <button
              onClick={handleClose}
              className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label="Close modal"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>

          {!isSubmitted ? (
            /* QUIZ QUESTIONS PHASE */
            <div className="mt-6 flex flex-col">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                <span>Step {currentStep + 1} of {questions.length}</span>
                <span>{Math.round(progressPercent)}% Complete</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-6">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8]"
                  style={{ width: `${progressPercent}%` }}
                  layoutId="quizProgress"
                />
              </div>

              {/* Question Headline */}
              <div className="flex items-start space-x-4 mb-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/50 dark:text-[#38BDF8]">
                  <currentQ.icon className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                    {currentQ.question}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {currentQ.description}
                  </p>
                </div>
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {currentQ.options.map((opt, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleSelectOption(opt.scoreValue)}
                    className="flex flex-col p-4 rounded-2xl border border-slate-200 hover:border-[#2563EB] dark:border-slate-800 dark:hover:border-[#38BDF8] bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 text-left transition-all group cursor-pointer"
                  >
                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8]">
                      {opt.label}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed flex-grow">
                      {opt.desc}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Navigation Back */}
              <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className={`flex items-center space-x-1.5 text-xs font-semibold py-2 px-3.5 rounded-full border border-slate-200 transition-colors ${
                    currentStep === 0
                      ? 'text-slate-300 border-slate-100 dark:text-slate-700 dark:border-slate-800 cursor-not-allowed'
                      : 'text-slate-600 border-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-800'
                  }`}
                >
                  <FiArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous Step</span>
                </button>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  SEBI registered advisory methodology
                </span>
              </div>
            </div>
          ) : (
            /* RESULTS PHASE */
            <div className="mt-6 flex flex-col text-left">
              {/* Trust Seal Banner */}
              <div className={`flex flex-col sm:flex-row items-center sm:items-start p-5 rounded-2xl border ${currentRiskVisuals.bgLight} mb-6 transition-all`}>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#10B981] text-white shadow-md mb-4 sm:mb-0 sm:mr-4">
                  <FiAward className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">
                    ONBOARDING AUDIT READY
                  </span>
                  <h3 className={`text-xl font-bold font-display ${currentRiskVisuals.textColor} mt-0.5`}>
                    {riskProfile.category} Risk Profile
                  </h3>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1">
                    {currentRiskVisuals.title} (Scored {riskProfile.score}/34)
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {currentRiskVisuals.desc}
                  </p>
                </div>
              </div>

              {/* Visual Asset Allocation Rings */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 bg-slate-50/50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 mb-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                    Recommended Asset Allocation
                  </h4>
                  <div className="space-y-3.5">
                    {/* Equity allocation bar */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                        <span className="flex items-center"><span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] mr-1.5"></span>Direct Equity Funds</span>
                        <span>{currentRiskVisuals.allocation.equity}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div className="h-full bg-[#2563EB]" style={{ width: `${currentRiskVisuals.allocation.equity}%` }} />
                      </div>
                    </div>

                    {/* Debt allocation bar */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                        <span className="flex items-center"><span className="h-2.5 w-2.5 rounded-full bg-[#10B981] mr-1.5"></span>Debt & Sovereigns</span>
                        <span>{currentRiskVisuals.allocation.debt}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div className="h-full bg-[#10B981]" style={{ width: `${currentRiskVisuals.allocation.debt}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center text-xs text-slate-500 dark:text-slate-400 space-y-2 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 pt-4 sm:pt-0 sm:pl-6 leading-relaxed">
                  <p>
                    📌 <strong>Expense Fee Saved:</strong> By investing in direct Mutual Funds recommended by Tejas instead of traditional brokers, you bypass the typical 1.25% commission. Over 15 years, this saves approximately <strong>₹8.4 Lakhs</strong> in pure compounding charges.
                  </p>
                  <p>
                    🔒 <strong>Fiduciary Protection:</strong> Tejas advisory adheres to absolute SEBI fiduciary guidelines. Your money routes directly through secure AMFI integrations.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-6 dark:border-slate-800">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="w-full sm:w-auto flex items-center justify-center space-x-1 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
                >
                  <FiArrowLeft className="h-3.5 w-3.5" />
                  <span>Retake Profile Quiz</span>
                </button>
                <div className="flex w-full sm:w-auto flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleClose}
                    className="w-full sm:w-auto text-center text-xs font-semibold py-2.5 px-5 rounded-full border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Close & Keep Profile
                  </button>
                  <button
                    onClick={() => {
                      handleClose();
                      // Redirect to calculators page
                      window.location.hash = '#/calculators';
                      // Wait, we use react-router so we could use a programmatic navigation or let the user click
                    }}
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 text-xs font-bold py-2.5 px-5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#10B981] text-white shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                  >
                    <span>View Direct SIP Recommendations</span>
                    <FiArrowRight className="h-3.5 w-3.5 animate-pulse" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default InvestmentQuiz;
