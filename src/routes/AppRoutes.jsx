import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Pages
import Home from '../pages/Home';
import About from '../pages/About';
import ServicesPage from '../pages/ServicesPage';
import CalculatorsPage from '../pages/CalculatorsPage';
import MutualFunds from '../pages/MutualFunds';
import Insurance from '../pages/Insurance';
import RetirementPlanning from '../pages/RetirementPlanning';
import Contact from '../pages/Contact';

// Calculators Components
import SIPCalculator from '../components/SIPCalculator';
import LumpsumCalculator from '../components/LumpsumCalculator';
import EMIEstimator from '../components/EMIEstimator';
import RetirementPlanner from '../components/RetirementPlanner';
import SWPCalculator from '../components/SWPCalculator';
import FDCalculator from '../components/FDCalculator';
import RDCalculator from '../components/RDCalculator';
import GoalPlanner from '../components/GoalPlanner';
import EducationPlanner from '../components/EducationPlanner';
import MarriagePlanner from '../components/MarriagePlanner';
import HomeLoanCalculator from '../components/HomeLoanCalculator';
import CarLoanCalculator from '../components/CarLoanCalculator';
import PersonalLoanCalculator from '../components/PersonalLoanCalculator';
import PPFCalculator from '../components/PPFCalculator';
import EPFCalculator from '../components/EPFCalculator';
import StepUpSIPCalculator from '../components/StepUpSIPCalculator';
import CompoundInterestCalculator from '../components/CompoundInterestCalculator';
import WealthGrowthCalculator from '../components/WealthGrowthCalculator';
import InflationCalculator from '../components/InflationCalculator';
import TaxSavingCalculator from '../components/TaxSavingCalculator';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Core Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/calculators" element={<CalculatorsPage />} />
      <Route path="/mutual-funds" element={<MutualFunds />} />
      <Route path="/insurance" element={<Insurance />} />
      <Route path="/retirement" element={<RetirementPlanning />} />
      <Route path="/contact" element={<Contact />} />

      {/* Individual Calculators Routes */}
      <Route path="/calculators/sip" element={<SIPCalculator />} />
      <Route path="/calculators/lumpsum" element={<LumpsumCalculator />} />
      <Route path="/calculators/emi" element={<EMIEstimator />} />
      <Route path="/calculators/retirement" element={<RetirementPlanner />} />
      <Route path="/calculators/swp" element={<SWPCalculator />} />
      <Route path="/calculators/fd" element={<FDCalculator />} />
      <Route path="/calculators/rd" element={<RDCalculator />} />
      <Route path="/calculators/goal" element={<GoalPlanner />} />
      <Route path="/calculators/education" element={<EducationPlanner />} />
      <Route path="/calculators/marriage" element={<MarriagePlanner />} />
      <Route path="/calculators/home-loan" element={<HomeLoanCalculator />} />
      <Route path="/calculators/car-loan" element={<CarLoanCalculator />} />
      <Route path="/calculators/personal-loan" element={<PersonalLoanCalculator />} />
      <Route path="/calculators/ppf" element={<PPFCalculator />} />
      <Route path="/calculators/epf" element={<EPFCalculator />} />
      <Route path="/calculators/step-up-sip" element={<StepUpSIPCalculator />} />
      <Route path="/calculators/compound-interest" element={<CompoundInterestCalculator />} />
      <Route path="/calculators/wealth-growth" element={<WealthGrowthCalculator />} />
      <Route path="/calculators/inflation" element={<InflationCalculator />} />
      <Route path="/calculators/tax-saving" element={<TaxSavingCalculator />} />

      {/* Fallback */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
