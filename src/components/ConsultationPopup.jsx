import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheckCircle, FiGift, FiChevronRight, FiCalendar } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const ConsultationPopup = () => {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState('offer'); // 'offer', 'form', 'success'
  const { consultationBooked, setConsultationBooked } = useFinance();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    amount: '₹5,00,000+',
    goal: 'Wealth Creation'
  });

  useEffect(() => {
    // Check if already booked or dismissed in this session
    const isDismissed = sessionStorage.getItem('tejas_consultation_dismissed');
    if (consultationBooked || isDismissed) return;

    const timer = setTimeout(() => {
      setShow(true);
    }, 15000); // 15 seconds delay

    return () => clearTimeout(timer);
  }, [consultationBooked]);

  const handleDismiss = () => {
    setShow(false);
    sessionStorage.setItem('tejas_consultation_dismissed', 'true');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      alert('Please fill out all required fields.');
      return;
    }
    // Simulate API call
    setStep('success');
    setConsultationBooked(true);
    // Dismiss after 4 seconds
    setTimeout(() => {
      setShow(false);
    }, 4000);
  };

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl glass-card border border-white/10 p-6 md:p-8"
          >
            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              aria-label="Dismiss"
            >
              <FiX className="h-5 w-5" />
            </button>

            {step === 'offer' && (
              <div className="text-center py-4">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#00D4FF]/25 to-[#F5B942]/25 text-[#F5B942] mb-4 animate-bounce">
                  <FiGift className="h-8 w-8" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white font-display">
                  Claim Your Free Consultation
                </h3>
                <p className="mt-2 text-sm text-slate-300 max-w-sm mx-auto">
                  Partner with a certified SEBI wealth specialist. Discover personalized tax-savings, portfolio reviews, and custom SIP goals.
                </p>
                <div className="mt-4 flex flex-col items-center justify-center space-y-2 text-xs text-[#00D4FF]">
                  <span className="flex items-center"><FiCheckCircle className="mr-1.5 text-[#00C853]" /> Tailored Portfolio Audit</span>
                  <span className="flex items-center"><FiCheckCircle className="mr-1.5 text-[#00C853]" /> Custom Retirement Checklist</span>
                </div>
                
                <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={() => setStep('form')}
                    className="glow-btn flex items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-[#00D4FF] to-[#00C853] px-6 py-3 text-sm font-semibold text-slate-950"
                  >
                    <span>Book Free Consultation</span>
                    <FiChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleDismiss}
                    className="rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-900 transition-colors"
                  >
                    Maybe Later
                  </button>
                </div>
              </div>
            )}

            {step === 'form' && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                  <FiCalendar className="text-[#00D4FF] h-5 w-5" />
                  <h3 className="text-lg font-bold text-white font-display">Provide Your Investment Preferences</h3>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Tejas Kumar"
                    className="w-full glass-input text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full glass-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@domain.com"
                      className="w-full glass-input text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Planned Investment Amount</label>
                    <select
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      className="w-full glass-input text-sm cursor-pointer"
                    >
                      <option value="Under ₹1,00,000" className="bg-slate-950">Under ₹1,00,000</option>
                      <option value="₹1,00,000 - ₹5,00,000" className="bg-slate-950">₹1,00,000 - ₹5,00,000</option>
                      <option value="₹5,00,000 - ₹20,00,000" className="bg-slate-950">₹5,00,000 - ₹20,00,000</option>
                      <option value="₹20,00,000+" className="bg-slate-950">₹20,00,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Core Financial Goal</label>
                    <select
                      name="goal"
                      value={formData.goal}
                      onChange={handleInputChange}
                      className="w-full glass-input text-sm cursor-pointer"
                    >
                      <option value="Wealth Creation" className="bg-slate-950">Wealth Creation (SIP/Funds)</option>
                      <option value="Tax Saving" className="bg-slate-950">Tax Saving (ELSS/PPF)</option>
                      <option value="Retirement Planning" className="bg-slate-950">Retirement Planning</option>
                      <option value="Children Education" className="bg-slate-950">Children Education</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full glow-btn rounded-lg bg-gradient-to-r from-[#00D4FF] to-[#00C853] py-3 text-sm font-semibold text-slate-950"
                >
                  Secure Free Appointment
                </button>
              </form>
            )}

            {step === 'success' && (
              <div className="text-center py-8">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', duration: 0.6 }}
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#00C853]/20 text-[#00C853] mb-4"
                >
                  <FiCheckCircle className="h-10 w-10" />
                </motion.div>
                <h3 className="text-xl font-bold text-white font-display">
                  Booking Confirmed!
                </h3>
                <p className="mt-2 text-sm text-slate-300 max-w-xs mx-auto">
                  Thank you, <span className="text-[#00D4FF] font-semibold">{formData.name}</span>. A wealth advisory consultant will contact you on <span className="text-[#00C853] font-semibold">{formData.phone}</span> shortly to coordinate your schedule.
                </p>
                <div className="mt-4 text-[10px] text-slate-500">
                  SEBI registered advisors adhere strictly to fiduciary code.
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConsultationPopup;
