import React from 'react';
import { FiShield, FiCheckCircle, FiLock, FiActivity, FiGlobe, FiDatabase } from 'react-icons/fi';

const TrustIndicators = () => {
  const seals = [
    { icon: FiShield, title: "SEBI REGISTERED", reg: "INA000015694", desc: "Fiduciary Fiduciary Audit" },
    { icon: FiCheckCircle, title: "AMFI REGISTERED", reg: "ARN-184592", desc: "Mutual Fund Distributor" },
    { icon: FiActivity, title: "NSE MEMBER", reg: "Exchange Broker ID", desc: "National Stock Exchange" },
    { icon: FiGlobe, title: "BSE MEMBER", reg: "Exchange Broker ID", desc: "Bombay Stock Exchange" },
    { icon: FiLock, title: "ISO 27001", reg: "Bank-Grade Encryption", desc: "Information Security" },
    { icon: FiDatabase, title: "CDSL DEPOSITORY", reg: "Secure Holdings Pool", desc: "Central Depository Services" }
  ];

  // Double the array to ensure continuous seamless marquee transition
  const marqueeItems = [...seals, ...seals];

  return (
    <section className="relative z-10 py-8 bg-white/40 border-y border-slate-200/60 backdrop-blur-md dark:bg-slate-950/40 dark:border-white/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 text-center mb-4 sm:px-6 lg:px-8">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">
          REGULATORY COMPLIANCE & BANK-GRADE SECURITY
        </span>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative flex w-full overflow-hidden">
        {/* Left & Right Gradients for Stripe-like fading edges */}
        <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-[#f8fafc] to-transparent dark:from-[#090d16] z-20 pointer-events-none sm:w-32"></div>
        <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-[#f8fafc] to-transparent dark:from-[#090d16] z-20 pointer-events-none sm:w-32"></div>

        <div className="animate-marquee flex gap-8 sm:gap-12 py-2">
          {marqueeItems.map((seal, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-3.5 px-6 py-2.5 rounded-2xl border border-slate-200/50 bg-white/80 shadow-[0_2px_10px_rgba(15,23,42,0.01)] hover:border-[#2563EB] transition-colors dark:border-white/5 dark:bg-slate-900/60 dark:hover:border-[#38BDF8] select-none cursor-pointer"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/40 dark:text-[#38BDF8]">
                <seal.icon className="h-5 w-5" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white font-display flex items-center space-x-1">
                  <span>{seal.title}</span>
                </h4>
                <p className="text-[10px] font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                  {seal.reg}
                </p>
                <p className="text-[9px] text-slate-500 dark:text-slate-400">
                  {seal.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
