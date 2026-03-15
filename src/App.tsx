/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import Converters from './pages/Converters';
import ConverterDetail from './pages/ConverterDetail';
import Tools from './pages/Tools';
import ToolDetail from './pages/ToolDetail';
import Finance from './pages/Finance';
import FinanceDetail from './pages/FinanceDetail';
import Settings from './pages/Settings';
import SplashScreen from './components/SplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500); // Show splash for 2.5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen key="splash" />}
      </AnimatePresence>
      
      {!showSplash && (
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
          </Route>
        </Routes>
      )}
    </BrowserRouter>
  );
}
