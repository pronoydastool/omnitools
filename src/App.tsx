/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Converters from './pages/Converters';
import ConverterDetail from './pages/ConverterDetail';
import Tools from './pages/Tools';
import ToolDetail from './pages/ToolDetail';
import Finance from './pages/Finance';
import FinanceDetail from './pages/FinanceDetail';
import Settings from './pages/Settings';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import { OnboardingProvider, useOnboarding } from './context/OnboardingContext';
import { useSettings } from './context/SettingsContext';
import OnboardingTour from './components/OnboardingTour';
import OnboardingFlow from './components/OnboardingFlow';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

function AppContent() {
  const { isWelcomeFlowOpen, completeWelcomeFlow, skipWelcomeFlow } = useOnboarding();
  const { toastMessage } = useSettings();

  return (
    <>
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-800 text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-emerald-700/50 flex items-center gap-2 max-w-sm w-[90%]"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center shrink-0">
              <Check size={12} strokeWidth={3} className="text-white" />
            </div>
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="converters" element={<Converters />} />
          <Route path="converters/:id" element={<ConverterDetail />} />
          <Route path="tools" element={<Tools />} />
          <Route path="tools/:id" element={<ToolDetail />} />
          <Route path="finance" element={<Finance />} />
          <Route path="finance/:id" element={<FinanceDetail />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
      </Routes>
      <OnboardingTour />
      <OnboardingFlow 
        isOpen={isWelcomeFlowOpen} 
        onComplete={completeWelcomeFlow} 
        onSkip={skipWelcomeFlow} 
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <OnboardingProvider>
        <AppContent />
      </OnboardingProvider>
    </BrowserRouter>
  );
}
