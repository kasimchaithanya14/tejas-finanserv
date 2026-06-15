import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiTrendingUp, FiPhone, FiSun, FiMoon, FiAward, FiSearch } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { theme, toggleTheme, setShowQuiz } = useFinance();

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchItems = [
    { name: 'SIP Calculator', path: '/calculators/sip', category: 'Calculators' },
    { name: 'Lumpsum Calculator', path: '/calculators/lumpsum', category: 'Calculators' },
    { name: 'EMI Estimator', path: '/calculators/emi', category: 'Calculators' },
    { name: 'Retirement Planner', path: '/calculators/retirement', category: 'Calculators' },
    { name: 'SWP Calculator', path: '/calculators/swp', category: 'Calculators' },
    { name: 'FD Calculator', path: '/calculators/fd', category: 'Calculators' },
    { name: 'RD Calculator', path: '/calculators/rd', category: 'Calculators' },
    { name: 'Goal Planner', path: '/calculators/goal', category: 'Calculators' },
    { name: 'Education Planner', path: '/calculators/education', category: 'Calculators' },
    { name: 'Marriage Planner', path: '/calculators/marriage', category: 'Calculators' },
    { name: 'Home Loan Calculator', path: '/calculators/home-loan', category: 'Calculators' },
    { name: 'Car Loan Calculator', path: '/calculators/car-loan', category: 'Calculators' },
    { name: 'Personal Loan Calculator', path: '/calculators/personal-loan', category: 'Calculators' },
    { name: 'PPF Calculator', path: '/calculators/ppf', category: 'Calculators' },
    { name: 'EPF Calculator', path: '/calculators/epf', category: 'Calculators' },
    { name: 'Step-up SIP Calculator', path: '/calculators/step-up-sip', category: 'Calculators' },
    { name: 'Compound Interest Calculator', path: '/calculators/compound-interest', category: 'Calculators' },
    { name: 'Wealth Growth Calculator', path: '/calculators/wealth-growth', category: 'Calculators' },
    { name: 'Inflation Calculator', path: '/calculators/inflation', category: 'Calculators' },
    { name: 'Tax Saving Calculator', path: '/calculators/tax-saving', category: 'Calculators' },
    { name: 'About Us', path: '/about', category: 'Pages' },
    { name: 'Financial Services', path: '/services', category: 'Pages' },
    { name: 'Insurance Planning', path: '/insurance', category: 'Pages' },
    { name: 'Mutual Funds', path: '/mutual-funds', category: 'Pages' },
    { name: 'Retirement Planning Info', path: '/retirement', category: 'Pages' },
    { name: 'Contact & Callback', path: '/contact', category: 'Pages' }
  ];

  const filteredSearchItems = searchQuery.trim() === ''
    ? searchItems.slice(0, 5)
    : searchItems.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Calculators', path: '/calculators' },
    { name: 'Mutual Funds', path: '/mutual-funds' },
    { name: 'Insurance', path: '/insurance' },
    { name: 'Retirement', path: '/retirement' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/75 backdrop-blur-md transition-colors dark:border-white/5 dark:bg-slate-950/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] p-1 text-white"
            >
              <FiTrendingUp className="h-5 w-5 font-bold" />
            </motion.div>
            <div className="flex flex-col text-left">
              <span className="text-lg font-bold tracking-tight text-slate-900 font-display dark:text-white md:text-xl">
                TEJAS
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">
                Financial Services
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#2563EB] dark:text-[#38BDF8]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Search Toggle Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Search Site"
            >
              <FiSearch className="h-4.5 w-4.5" />
            </button>

            {/* Onboarding Quiz Button */}
            <button
              onClick={() => setShowQuiz(true)}
              className="flex items-center space-x-1.5 text-xs font-semibold py-2 px-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors border border-slate-200/50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:border-white/5"
            >
              <FiAward className="text-[#FBBF24]" />
              <span>Investment Quiz</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle Theme Mode"
            >
              {theme === 'light' ? <FiMoon className="h-4.5 w-4.5" /> : <FiSun className="h-4.5 w-4.5" />}
            </button>

            <Link
              to="/contact"
              className="glow-btn flex items-center space-x-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#10B981] px-5 py-2.5 text-xs font-bold text-white transition-all shadow-[0_4px_14px_rgba(37,99,235,0.2)] hover:shadow-[0_4px_20px_rgba(37,99,235,0.35)]"
            >
              <FiPhone className="h-3.5 w-3.5 animate-pulse" />
              <span>Book Consultation</span>
            </Link>
          </div>

          {/* Mobile Menu & Theme Button */}
          <div className="flex items-center space-x-3 lg:hidden">
            {/* Search Toggle Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-900 dark:text-slate-300"
              aria-label="Search Site"
            >
              <FiSearch className="h-4.5 w-4.5" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-900 dark:text-slate-300"
              aria-label="Toggle Theme Mode"
            >
              {theme === 'light' ? <FiMoon className="h-4.5 w-4.5" /> : <FiSun className="h-4.5 w-4.5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-b border-slate-200 bg-white dark:border-white/5 dark:bg-slate-950/95"
          >
            <div className="space-y-1 px-2 pt-2 pb-4 sm:px-3 text-left">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-xl px-3 py-2.5 text-base font-medium transition-all ${
                      isActive
                        ? 'bg-slate-100 text-[#2563EB] dark:bg-slate-900 dark:text-[#38BDF8]'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              <div className="pt-4 pb-2 border-t border-slate-200 dark:border-white/5 space-y-3">
                <button
                  onClick={() => {
                    setShowQuiz(true);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold border border-slate-200/50 dark:bg-slate-900 dark:text-slate-300"
                >
                  <FiAward className="text-[#FBBF24] h-4 w-4" />
                  <span>Start Onboarding Quiz</span>
                </button>

                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#10B981] py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.2)]"
                >
                  <FiPhone className="h-4 w-4" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glassmorphic Search Command Palette Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 p-4 pt-24 backdrop-blur-sm"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-250 bg-white/95 shadow-2xl dark:border-white/10 dark:bg-slate-900/95"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Bar Input */}
              <div className="flex items-center border-b border-slate-200/60 px-4 dark:border-white/10">
                <FiSearch className="h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search calculators & pages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border-none bg-transparent py-4 pl-3 pr-4 text-sm outline-none text-slate-900 dark:text-white"
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 border-none cursor-pointer"
                >
                  ESC
                </button>
              </div>

              {/* Search Results list */}
              <div className="max-h-72 overflow-y-auto p-2 scrollbar-none">
                {filteredSearchItems.length > 0 ? (
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold text-slate-400 px-3 py-1.5 uppercase block tracking-wider text-left">
                      {searchQuery.trim() === '' ? 'Popular Suggestions' : 'Search Results'}
                    </span>
                    {filteredSearchItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-slate-700 dark:text-slate-350 hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                      >
                        <span>{item.name}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] text-slate-500 dark:bg-slate-800 dark:text-slate-400 uppercase tracking-wider font-bold">
                          {item.category}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                    No calculators or pages found for "{searchQuery}"
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
