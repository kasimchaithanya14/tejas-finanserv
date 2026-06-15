import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiMail, FiPhone, FiMapPin, FiMessageSquare } from 'react-icons/fi';
import { FaWhatsapp, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-slate-200/50 bg-white/95 pt-16 pb-8 backdrop-blur-md dark:border-white/5 dark:bg-slate-950/80 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 text-left">
          
          {/* Brand Info */}
          <div className="flex flex-col space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] p-1 text-white">
                <FiTrendingUp className="h-5 w-5 font-bold" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-slate-900 font-display dark:text-white">TEJAS</span>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">Financial Services</span>
              </div>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400">
              Empowering Indian families to build wealth and secure their financial horizons through transparent direct mutual fund advisory.
            </p>
            <div className="flex space-x-3 pt-2">
              <a 
                href="https://wa.me/919490716662" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-[#10B981] transition-colors dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                <FaWhatsapp className="h-4.5 w-4.5" />
              </a>
              <a 
                href="#" 
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-sky-500 transition-colors dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                <FaTwitter className="h-4.5 w-4.5" />
              </a>
              <a 
                href="#" 
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-blue-600 transition-colors dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                <FaLinkedinIn className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Pages */}
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-slate-900 font-display dark:text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <li><Link to="/mutual-funds" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Mutual Funds Advisor</Link></li>
              <li><Link to="/insurance" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Insurance Planning</Link></li>
              <li><Link to="/retirement" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Retirement Architect</Link></li>
              <li><Link to="/services" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Portfolio Review</Link></li>
              <li><Link to="/calculators" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Tax Saving Portfolios</Link></li>
            </ul>
          </div>

          {/* Core Calculators */}
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-slate-900 font-display dark:text-white">Calculators Hub</h3>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <li><Link to="/calculators" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">SIP Calculator</Link></li>
              <li><Link to="/calculators" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Lumpsum Calculator</Link></li>
              <li><Link to="/calculators" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">EMI Estimator</Link></li>
              <li><Link to="/calculators" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Retirement Planner</Link></li>
              <li><Link to="/calculators" className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors">Inflation Calculator</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col space-y-3.5">
            <h3 className="text-xs font-bold tracking-widest uppercase text-slate-900 font-display dark:text-white">Tejas Headquarters</h3>
            <div className="flex items-start space-x-2 text-xs font-semibold text-slate-600 dark:text-slate-350 leading-relaxed">
              <FiMapPin className="h-4.5 w-4.5 mt-0.5 text-[#FBBF24]" />
              <span>Water Tank Rd, Yanamalakuduru, Ramalingeswara Nagar, Vijayawada, Andhra Pradesh 520007, India</span>
            </div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600 dark:text-slate-350">
              <FiPhone className="h-4.5 w-4.5 text-[#2563EB] dark:text-[#38BDF8]" />
              <span>+91 94907 16662</span>
            </div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600 dark:text-slate-350">
              <FiMail className="h-4.5 w-4.5 text-[#10B981]" />
              <a href="mailto:admin@tejasfinserv.com" className="hover:text-[#10B981] transition-colors">admin@tejasfinserv.com</a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-200/60 dark:border-white/5"></div>

        {/* SEBI Compliance Notes */}
        <div className="rounded-2xl border border-slate-200/50 bg-slate-50/50 p-5 text-[10px] text-slate-500 leading-relaxed dark:border-white/5 dark:bg-slate-900/35 dark:text-slate-400">
          <p className="font-bold text-slate-800 dark:text-slate-200 mb-2">SEBI REGULATORY DISCLAIMER & IMPORTANT INFORMATION:</p>
          <p className="mb-2">
            Tejas Financial Services is a registered Wealth Advisory firm. Investment in the securities market is subject to market risks. Read all the related scheme information and offer documents carefully before making any investments.
          </p>
          <p>
            Past performance is not indicative of future results. Mutual Fund investments are subject to market volatility, and there is no guarantee of profits or protection from losses. Direct commissions are zero for direct plan distributions. Please review risk profiling prior to choosing active wealth schemes.
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0 text-[11px] font-semibold text-slate-500">
          <span>&copy; {new Date().getFullYear()} Tejas Financial Services. All rights reserved.</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">SEBI Registration Details</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
