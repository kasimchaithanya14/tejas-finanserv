import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail } from 'react-icons/fi';
import ContactSection from '../components/ContactSection';

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="relative z-10"
    >
      {/* Banner */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 text-left">
        <div className="rounded-3xl glass-card p-8 md:p-12 mb-6 relative overflow-hidden shadow-md">
          <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-[#2563EB]/5 rounded-full blur-3xl"></div>
          
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8] flex items-center mb-3">
              <FiPhone className="mr-1.5 animate-pulse" /> FIDUCIARY ASSISTANCE
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display dark:text-white">
              Connect With Us
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed dark:text-slate-400 font-medium">
              Have questions about direct funds or need dedicated assistance setting up calculators scenarios? Our team is available to coordinate schedules immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Contact Section */}
      <ContactSection />

      {/* Business Hours Information */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 text-left">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display mb-2 dark:text-white">⏱️ Advisory Timings</h3>
            <p className="text-xs text-slate-555 leading-relaxed dark:text-slate-400 font-medium">
              Monday — Friday: 9:00 AM to 6:30 PM IST.<br />
              Saturday: 10:00 AM to 2:00 PM IST.<br />
              Sunday: Closed (SEBI trading holiday).
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display mb-2 dark:text-white">🛡️ Strict Fiduciary Standard</h3>
            <p className="text-xs text-slate-555 leading-relaxed dark:text-slate-400 font-medium">
              Our support and advisory staff are 100% salaried professionals. We do not hire commission-agent structures, guaranteeing completely objective assistance.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display mb-2 dark:text-white">💬 Escalation Support</h3>
            <p className="text-xs text-slate-555 leading-relaxed dark:text-slate-400 font-medium">
              For active clients needing urgent rebalancing assistance or redemption support, please email <span className="text-[#2563EB] font-bold hover:underline dark:text-[#38BDF8]">admin@tejasfinserv.com</span>.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
