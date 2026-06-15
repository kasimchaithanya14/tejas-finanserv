import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};

export const FinanceProvider = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('tejas_theme');
    return saved ? saved : 'light';
  });

  // Global Net Worth States
  const [netWorth, setNetWorth] = useState(() => {
    const saved = localStorage.getItem('tejas_networth');
    return saved ? JSON.parse(saved) : {
      savings: 250000,
      mutualFunds: 480000,
      stocks: 150000,
      gold: 120000,
      fixedDeposit: 300000,
      homeLoan: 0,
      carLoan: 0,
      otherDebts: 0
    };
  });

  // Risk Profiler / Onboarding states
  const [riskProfile, setRiskProfile] = useState(() => {
    const saved = localStorage.getItem('tejas_risk_profile');
    return saved ? JSON.parse(saved) : {
      score: 0,
      category: 'Moderate', 
      answers: {}
    };
  });

  const [healthScore, setHealthScore] = useState(() => {
    const saved = localStorage.getItem('tejas_health_score');
    return saved ? parseInt(saved, 10) : 72;
  });

  const [savedScenarios, setSavedScenarios] = useState(() => {
    const saved = localStorage.getItem('tejas_scenarios');
    return saved ? JSON.parse(saved) : [];
  });

  const [consultationBooked, setConsultationBooked] = useState(false);

  // Gamified UX Modals Controls
  const [showQuiz, setShowQuiz] = useState(false);
  const [showWizard, setShowWizard] = useState(false);

  // Mock AI Assistant Chats State
  const [aiMessages, setAiMessages] = useState([
    { sender: 'ai', text: "Hello! I am Tejas, your fiduciary wealth advisor assistant. Ask me anything about tax saving, direct plans, compound interest, or retirement horizons!", time: 'Just now' }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Sync Theme to HTML Element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('tejas_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('tejas_networth', JSON.stringify(netWorth));
  }, [netWorth]);

  useEffect(() => {
    localStorage.setItem('tejas_risk_profile', JSON.stringify(riskProfile));
  }, [riskProfile]);

  useEffect(() => {
    localStorage.setItem('tejas_health_score', healthScore.toString());
  }, [healthScore]);

  useEffect(() => {
    localStorage.setItem('tejas_scenarios', JSON.stringify(savedScenarios));
  }, [savedScenarios]);

  // Utility: Format to Indian Rupees
  const formatINR = (value) => {
    if (value === undefined || value === null || isNaN(value)) return '₹0';
    const num = Math.round(Number(value));
    
    // Custom Indian formatting (e.g. ₹5,00,000)
    const str = num.toString();
    let lastThree = str.substring(str.length - 3);
    const otherNumbers = str.substring(0, str.length - 3);
    if (otherNumbers !== '') {
      lastThree = ',' + lastThree;
    }
    const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    return `₹${formatted}`;
  };

  // Math: Future Value of SIP
  const calculateSIP = (monthlyInvestment, annualRate, years) => {
    const P = Number(monthlyInvestment);
    const i = Number(annualRate) / 100 / 12;
    const n = Number(years) * 12;

    if (i === 0) return { totalInvestment: P * n, estimatedReturns: 0, totalValue: P * n };

    const totalValue = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const totalInvestment = P * n;
    const estimatedReturns = Math.max(0, totalValue - totalInvestment);

    return {
      totalInvestment,
      estimatedReturns,
      totalValue
    };
  };

  // Math: Lumpsum Compounding
  const calculateLumpsum = (principal, annualRate, years) => {
    const P = Number(principal);
    const r = Number(annualRate) / 100;
    const t = Number(years);

    const totalValue = P * Math.pow(1 + r, t);
    const totalInvestment = P;
    const estimatedReturns = Math.max(0, totalValue - totalInvestment);

    return {
      totalInvestment,
      estimatedReturns,
      totalValue
    };
  };

  // Math: Step Up SIP
  const calculateStepUpSIP = (monthlyInvestment, annualRate, years, annualStepUp) => {
    let totalInvestment = 0;
    let totalValue = 0;
    const rateOfReturn = Number(annualRate) / 100 / 12;
    let currentMonthly = Number(monthlyInvestment);
    const stepUpPct = Number(annualStepUp) / 100;

    for (let year = 1; year <= years; year++) {
      for (let month = 1; month <= 12; month++) {
        totalInvestment += currentMonthly;
        totalValue = (totalValue + currentMonthly) * (1 + rateOfReturn);
      }
      currentMonthly = currentMonthly * (1 + stepUpPct);
    }

    return {
      totalInvestment,
      estimatedReturns: Math.max(0, totalValue - totalInvestment),
      totalValue
    };
  };

  // Math: EMI Calculation
  const calculateEMI = (loanAmount, annualRate, tenureMonths) => {
    const P = Number(loanAmount);
    const r = Number(annualRate) / 100 / 12;
    const n = Number(tenureMonths);

    if (r === 0) {
      return {
        monthlyEMI: P / n,
        totalInterest: 0,
        totalAmount: P,
        amortization: []
      };
    }

    const emiFactor = Math.pow(1 + r, n);
    const monthlyEMI = P * r * emiFactor / (emiFactor - 1);
    const totalAmount = monthlyEMI * n;
    const totalInterest = Math.max(0, totalAmount - P);

    // Build Amortization
    let balance = P;
    const amortization = [];
    for (let month = 1; month <= n; month++) {
      const interestPaid = balance * r;
      const principalPaid = monthlyEMI - interestPaid;
      balance = Math.max(0, balance - principalPaid);
      
      if (month % 12 === 0 || month === n || n <= 24) {
        amortization.push({
          period: n <= 24 ? `Month ${month}` : `Year ${Math.round(month / 12)}`,
          principal: principalPaid,
          interest: interestPaid,
          balance
        });
      }
    }

    return {
      monthlyEMI,
      totalInterest,
      totalAmount,
      amortization
    };
  };

  // Net Worth Helpers
  const getNetWorthTotal = () => {
    const assets = Number(netWorth.savings) + Number(netWorth.mutualFunds) + Number(netWorth.stocks) + Number(netWorth.gold) + Number(netWorth.fixedDeposit);
    const liabilities = Number(netWorth.homeLoan) + Number(netWorth.carLoan) + Number(netWorth.otherDebts);
    return {
      assets,
      liabilities,
      netWorth: assets - liabilities
    };
  };

  const updateNetWorthItem = (key, value) => {
    setNetWorth(prev => ({
      ...prev,
      [key]: Number(value)
    }));
  };

  // Risk Profiler scoring
  const handleRiskAnswers = (answers) => {
    let score = 0;
    Object.values(answers).forEach(val => {
      score += Number(val);
    });

    let category = 'Moderate';
    if (score <= 10) category = 'Conservative';
    else if (score >= 22) category = 'Aggressive';

    setRiskProfile({
      score,
      category,
      answers
    });
  };

  // Recalculate health score
  const recalculateHealthScore = () => {
    const { assets, liabilities } = getNetWorthTotal();
    let score = 50; 

    const ratio = assets > 0 ? (liabilities / assets) : 1;
    if (ratio === 0) score += 20;
    else if (ratio < 0.2) score += 15;
    else if (ratio < 0.5) score += 5;
    else score -= 10;

    if (netWorth.savings > 100000) score += 15;
    if (netWorth.mutualFunds > 200000) score += 15;

    const finalScore = Math.max(30, Math.min(99, score));
    setHealthScore(finalScore);
  };

  // Save scenarios
  const saveScenario = (type, inputs, results) => {
    const newScenario = {
      id: Date.now(),
      type,
      date: new Date().toLocaleDateString('en-IN'),
      inputs,
      results
    };
    setSavedScenarios(prev => [newScenario, ...prev]);
  };

  const deleteScenario = (id) => {
    setSavedScenarios(prev => prev.filter(s => s.id !== id));
  };

  // AI Mock Advice responder
  const sendAIMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setAiMessages(prev => [...prev, userMsg]);
    setIsAiTyping(true);

    // Simulate thinking interval
    setTimeout(() => {
      const q = text.toLowerCase();
      let reply = "I'm always ready to coordinate. I highly recommend booking our complimentary Wealth Health consultation to get a SEBI-registered portfolio audit custom-fit to your family basics!";

      if (q.includes('tax') || q.includes('elss')) {
        reply = "💡 For tax saving, Direct Equity Linked Savings Schemes (ELSS) are highly efficient. Under Section 80C, you save up to ₹46,800 annually. Unlike banks which push regular plans with 1.45% expense ratios, Tejas direct plans charge only 0.12%, saving you lakhs in compounding gains!";
      } else if (q.includes('sip')) {
        reply = "📈 Systematic Investment Plans (SIP) leverage Rupee Cost Averaging. If you invest ₹10,000 monthly for 15 years at an expected 12% CAGR, your corpus compounds to ₹50 Lakhs! Try calibrating our Step-Up SIP calculator to match your annual salary raises.";
      } else if (q.includes('retire')) {
        reply = "🛡️ Retirement planning is all about inflation defense. Since inflation (avg 6.5% in India) doubles living costs every 12 years, we suggest a 3-Bucket strategy: high-growth direct equity for future years, liquid debt pools for short-term payouts, and an automated post-retirement monthly SWP.";
      } else if (q.includes('insurance') || q.includes('hlv')) {
        reply = "🏥 Fiduciary Rule: Avoid high-fee investment-linked insurance plans (ULIPs/Endowments). They restrict capital and yield only 4%. Secure a pure Term Cover equal to 15x-20x your Human Life Value (HLV) combined with an independent base + Super Top-Up medical cover.";
      } else if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
        reply = "Hello! 👋 Glad to help. What financial goal can we map out today? We can plan your child's education, model home loan EMIs, or review tax-saving allocations.";
      }

      const aiMsg = {
        sender: 'ai',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setAiMessages(prev => [...prev, aiMsg]);
      setIsAiTyping(false);
    }, 1200);
  };

  return (
    <FinanceContext.Provider
      value={{
        theme,
        toggleTheme,
        netWorth,
        updateNetWorthItem,
        getNetWorthTotal,
        riskProfile,
        handleRiskAnswers,
        healthScore,
        recalculateHealthScore,
        savedScenarios,
        saveScenario,
        deleteScenario,
        consultationBooked,
        setConsultationBooked,
        formatINR,
        calculateSIP,
        calculateLumpsum,
        calculateStepUpSIP,
        calculateEMI,
        // gamified UX states
        showQuiz,
        setShowQuiz,
        showWizard,
        setShowWizard,
        aiMessages,
        isAiTyping,
        sendAIMessage
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
