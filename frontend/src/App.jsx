import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import HowToUse from './pages/HowToUse';
import FAQ from './pages/FAQ';

import Results from './pages/Results';
import Hero3D from './components/canvas/Hero3D';
import ScrollToTop from './components/ScrollToTop';
import CursorEffects from './components/CursorEffects';

function App() {
  return (
    <div className="app-container">
      <CursorEffects />
      <ScrollToTop />
      <Hero3D />
      <div className="main-content">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/faq" element={<FAQ />} />

          <Route path="/results" element={<Results />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
