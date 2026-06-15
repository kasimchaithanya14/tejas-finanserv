import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMapPin, 
  FiPhone, 
  FiMail, 
  FiCheckCircle, 
  FiChevronRight,
  FiMessageSquare 
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useFinance } from '../context/FinanceContext';

const ContactSection = () => {
  const { consultationBooked, setConsultationBooked, theme } = useFinance();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    amount: '₹5,00,000+',
    goal: 'Wealth Advisory',
    message: ''
  });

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
    setSubmitted(true);
    setConsultationBooked(true);
  };

  return (
    <section className="relative z-10 py-24 bg-slate-50/20 dark:bg-slate-900/10 border-b border-slate-200/60 dark:border-white/5 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header with Blue-Emerald Gradient Badge */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-1.5 py-1 px-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#10B981] text-white text-xs font-bold shadow-sm mb-4">
            <FiMessageSquare className="animate-pulse" />
            <span>CONNECT WITH LICENSED ADVISORS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight dark:text-white">
            Initiate Your Wealth Plan
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed max-w-xl mx-auto dark:text-slate-400">
            Ready to calibrate your portfolio or map an inflation-proof retirement horizon? Fill out our structured inquiry or click below to connect with us immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Contact Details & Google Maps (Col-5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Contact Details Card */}
            <div className="glass-card rounded-3xl p-6 md:p-8 text-left flex flex-col justify-between space-y-6">
              <h3 className="text-lg font-bold text-slate-900 font-display dark:text-white">Tejas Headquarters</h3>
              
              <div className="flex items-start space-x-3.5">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] border border-blue-100 flex-shrink-0 dark:bg-slate-950 dark:border-slate-800">
                  <FiMapPin className="h-5.5 w-5.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Physical Address</span>
                  <span className="text-xs font-bold text-slate-800 mt-1 leading-relaxed dark:text-slate-200">
                    Tejas Financial Services,<br />
                    Water Tank Rd, Yanamalakuduru, Ramalingeswara Nagar, Vijayawada, Andhra Pradesh 520007, India
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] border border-blue-100 flex-shrink-0 dark:bg-slate-950 dark:border-slate-800">
                  <FiPhone className="h-5.5 w-5.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Direct Hotline</span>
                  <a href="tel:+919490716662" className="text-xs font-bold text-slate-800 hover:text-[#2563EB] mt-1 transition-colors dark:text-slate-200 dark:hover:text-[#38BDF8]">
                    +91 94907 16662
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-blue-50 text-[#10B981] border border-emerald-100 flex-shrink-0 dark:bg-slate-950 dark:border-slate-800">
                  <FiMail className="h-5.5 w-5.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Official Email</span>
                  <a href="mailto:admin@tejasfinserv.com" className="text-xs font-bold text-slate-800 hover:text-[#10B981] mt-1 transition-colors dark:text-slate-200 dark:hover:text-emerald-400">
                    admin@tejasfinserv.com
                  </a>
                </div>
              </div>

              {/* Instant Social Channels */}
              <div className="pt-5 border-t border-slate-100 grid grid-cols-2 gap-3.5 dark:border-slate-800">
                <a 
                  href="https://wa.me/919490716662?text=Hello%20Tejas%20Financial%20Services%2C%20I%20would%20like%20to%20query%20about%20your%20Direct%20Wealth%20Advisory." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#10B981] text-xs font-bold transition-all border border-emerald-100/50 dark:bg-emerald-950/20 dark:border-emerald-900/35 dark:hover:bg-emerald-950/40 cursor-pointer"
                >
                  <FaWhatsapp className="h-4.5 w-4.5" />
                  <span>WhatsApp Us</span>
                </a>
                <a 
                  href="tel:+919490716662" 
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563EB] text-xs font-bold transition-all border border-blue-100/50 dark:bg-blue-950/20 dark:border-blue-900/35 dark:hover:bg-blue-950/40 cursor-pointer"
                >
                  <FiPhone className="h-4 w-4" />
                  <span>Call Advisor</span>
                </a>
              </div>

            </div>

            {/* Google Map iframe */}
            <div className="glass-card rounded-3xl overflow-hidden flex-grow min-h-[220px] relative">
              <iframe
                title="Tejas Office Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.666627096686!2d80.6480153!3d16.5061743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35eff8317c919d%3A0xe543e34b17bfb21c!2sVijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full min-h-[220px] border-0 opacity-85 filter grayscale contrast-115"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

          {/* Column 2: Inquiry Lead Form (Col-7) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="glass-card rounded-3xl p-6 md:p-8 text-left h-full flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="contact-form"
                    onSubmit={handleSubmit} 
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex items-center space-x-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
                      <FiMessageSquare className="text-[#2563EB] h-5 w-5 dark:text-[#38BDF8]" />
                      <h3 className="text-lg font-bold text-slate-900 font-display dark:text-white">Structured Inquiry Audit</h3>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-550 mb-1.5 dark:text-slate-350">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Kishore Tejas"
                        className="w-full glass-input text-xs font-semibold focus:font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-550 mb-1.5 dark:text-slate-350">Phone / WhatsApp *</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full glass-input text-xs font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-550 mb-1.5 dark:text-slate-350">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="name@domain.com"
                          className="w-full glass-input text-xs font-semibold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-550 mb-1.5 dark:text-slate-350">Planned Investment Size</label>
                        <select
                          name="amount"
                          value={formData.amount}
                          onChange={handleInputChange}
                          className="w-full glass-input text-xs font-bold cursor-pointer dark:bg-slate-900"
                        >
                          <option value="Under ₹1,00,000">Under ₹1,00,000</option>
                          <option value="₹1,00,000 - ₹5,00,000">₹1,00,000 - ₹5,00,000</option>
                          <option value="₹5,00,000 - ₹20,00,000">₹5,00,000 - ₹20,00,000</option>
                          <option value="₹20,00,000+">₹20,00,000+</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-550 mb-1.5 dark:text-slate-350">Target Wealth Goal</label>
                        <select
                          name="goal"
                          value={formData.goal}
                          onChange={handleInputChange}
                          className="w-full glass-input text-xs font-bold cursor-pointer dark:bg-slate-900"
                        >
                          <option value="Wealth Advisory">Wealth Advisory</option>
                          <option value="Mutual Funds">Mutual Funds Allocation</option>
                          <option value="Tax Saving Portfolio">Tax Saving Portfolio</option>
                          <option value="Retirement Check">Retirement Checkup</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-550 mb-1.5 dark:text-slate-350">Detailed Message (Optional)</label>
                      <textarea
                        name="message"
                        rows="3"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Outline your primary query or compound calculator milestones..."
                        className="w-full glass-input text-xs font-semibold resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#10B981] py-4 text-xs font-bold text-white flex items-center justify-center space-x-2 shadow-[0_4px_14px_rgba(37,99,235,0.2)] hover:shadow-lg transition-shadow cursor-pointer"
                    >
                      <span>Secure Fiduciary Audit Appointment</span>
                      <FiChevronRight className="h-4 w-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success-box"
                    className="text-center py-8"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 text-[#10B981] mb-4 dark:bg-emerald-950/20 dark:border-emerald-900/35">
                      <FiCheckCircle className="h-9 w-9" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 font-display dark:text-white">Inquiry Registered!</h3>
                    <p className="mt-3 text-xs font-semibold text-slate-555 max-w-sm mx-auto leading-relaxed dark:text-slate-300">
                      Thank you, <span className="text-[#2563EB] font-bold dark:text-[#38BDF8]">{formData.name}</span>. A wealth strategist will review your query (<span className="text-[#10B981] font-bold">{formData.goal}</span>) and contact you at <span className="text-slate-900 font-bold dark:text-white">{formData.phone}</span> within 24 hours.
                    </p>
                    <div className="mt-8 text-[10px] text-slate-400 font-medium">
                      SEBI registered advisors. Your data is strictly secured under ISO 27001 mandates.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>

      {/* Floating Action WhatsApp Support Button on Bottom-Left */}
      <motion.a
        href="https://wa.me/919490716662?text=Hello%20Tejas%20Financial%20Services%2C%20I%20would%20like%20to%20query%20about%20my%20wealth%20portfolio."
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, type: 'spring' }}
        className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20ba5a] transition-colors focus:outline-none md:h-15 md:w-15 cursor-pointer"
        aria-label="Contact via WhatsApp"
      >
        <FaWhatsapp className="h-8 w-8" />
      </motion.a>
    </section>
  );
};

export default ContactSection;
