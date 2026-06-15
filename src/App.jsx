import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingBackground from './components/FloatingBackground';
import ConsultationPopup from './components/ConsultationPopup';
import InvestmentQuiz from './components/InvestmentQuiz';
import AIAssistant from './components/AIAssistant';
import AppRoutes from './routes/AppRoutes';
import { FinanceProvider } from './context/FinanceContext';
import './App.css';

function App() {
  return (
    <FinanceProvider>
      <div className="relative min-h-screen flex flex-col text-slate-900 dark:text-slate-100 bg-transparent overflow-x-hidden transition-colors duration-300">
        {/* Ambient floating radial glows and indicators */}
        <FloatingBackground />
        
        {/* Glassmorphic navigation header */}
        <Navbar />

        {/* Main route viewport */}
        <main className="flex-grow relative">
          <AppRoutes />
        </main>

        {/* Onboarding gamified Investment Quiz */}
        <InvestmentQuiz />

        {/* Floating Conversational AI Financial Assistant */}
        <AIAssistant />

        {/* Consultation Timed Lead Popup */}
        <ConsultationPopup />

        {/* Corporate SEBI Compliant Footer */}
        <Footer />
      </div>
    </FinanceProvider>
  );
}

export default App;
