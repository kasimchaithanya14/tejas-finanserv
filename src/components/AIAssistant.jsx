import React, { useState, useRef, useEffect } from 'react';
import { motion as framerMotion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend, FiHelpCircle } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';

const AIAssistant = () => {
  const { aiMessages, isAiTyping, sendAIMessage } = useFinance();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    { text: "Tax Saving Direct Plans", label: "Save Taxes" },
    { text: "Direct Mutual Funds vs Regular Plans", label: "Direct Funds" },
    { text: "Sustainable Retirement SWP Bucket", label: "Retirement SWP" },
    { text: "Term Insurance HLV multiplier rules", label: "Insurance Plan" }
  ];

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendAIMessage(input);
    setInput('');
  };

  const handleQuickClick = (promptText) => {
    sendAIMessage(promptText);
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, isAiTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Expanded chat window */}
      <AnimatePresence>
        {isOpen && (
          <framerMotion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-[340px] sm:w-[380px] h-[500px] rounded-3xl glass-card border border-slate-200/80 shadow-2xl overflow-hidden flex flex-col bg-white/95 mb-4 dark:border-white/5 dark:bg-slate-900/95"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] p-4 text-white flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold uppercase tracking-wider font-display leading-none">Tejas Wealth Advisor</span>
                  <span className="text-[9px] text-white/80 mt-0.5">SEBI-Compliant Assistant</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-slate-200 focus:outline-none"
              >
                <FiX className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Scrollable messages history container */}
            <div className="flex-grow p-4 overflow-y-auto space-y-3 scrollbar-none flex flex-col">
              {aiMessages.map((msg, idx) => {
                const isAI = msg.sender === 'ai';
                return (
                  <div
                    key={idx}
                    className={`flex flex-col max-w-[80%] text-xs leading-relaxed p-3.5 rounded-2xl text-left ${
                      isAI 
                        ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 self-start rounded-tl-none' 
                        : 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white self-end rounded-tr-none shadow-md shadow-blue-500/10'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className={`text-[8px] mt-1 block text-right ${isAI ? 'text-slate-400' : 'text-white/75'}`}>
                      {msg.time}
                    </span>
                  </div>
                );
              })}
              
              {/* Typing simulation bubble */}
              {isAiTyping && (
                <div className="bg-slate-100 text-slate-400 dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none self-start flex items-center space-x-1.5 text-xs min-w-[50px] justify-center">
                  <span className="h-1.5 w-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-1.5 w-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-1.5 w-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Helper Prompts */}
            {aiMessages.length === 1 && (
              <div className="px-4 py-2 border-t border-slate-100 dark:border-white/5 flex flex-wrap gap-1.5 justify-start">
                {quickPrompts.map((p, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickClick(p.text)}
                    className="text-[9px] font-semibold py-1.5 px-2.5 rounded-full border border-slate-200/50 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors dark:bg-slate-800 dark:border-white/5 dark:text-slate-300 dark:hover:bg-slate-750"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Footer Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-100 dark:border-white/5 flex items-center bg-white dark:bg-slate-900">
              <input
                type="text"
                placeholder="Ask about direct funds, tax, or HLV..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow glass-input text-xs py-2 px-3 focus:ring-1 focus:ring-[#2563EB] dark:bg-slate-800/80"
              />
              <button
                type="submit"
                className="ml-2 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] text-white hover:shadow-lg shadow-blue-500/10 focus:outline-none"
              >
                <FiSend className="h-4 w-4" />
              </button>
            </form>
          </framerMotion.div>
        )}
      </AnimatePresence>

      {/* Floating bubble button */}
      <framerMotion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] text-white shadow-[0_4px_20px_rgba(37,99,235,0.4)] cursor-pointer focus:outline-none relative group"
        aria-label="Launch AI Assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <framerMotion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiX className="h-6 w-6" />
            </framerMotion.div>
          ) : (
            <framerMotion.div
              key="msg"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiMessageSquare className="h-6 w-6" />
            </framerMotion.div>
          )}
        </AnimatePresence>
        
        {/* Glowing badge */}
        {!isOpen && (
          <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-[#10B981] border-2 border-white dark:border-slate-900 animate-ping" />
        )}
      </framerMotion.button>

    </div>
  );
};

export default AIAssistant;
