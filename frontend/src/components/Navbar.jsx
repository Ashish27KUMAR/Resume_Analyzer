import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import brandLogo from '../assets/Logo.png';

const AnimatedHamburger = ({ isOpen }) => (
  <div style={{ width: '28px', height: '22px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 10001, cursor: 'pointer' }}>
    <motion.div
      animate={isOpen ? { rotate: 45, y: 10 } : { rotate: 0, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ width: '100%', height: '2px', background: 'hsl(var(--primary-glow))', transformOrigin: 'center' }}
    />
    <motion.div
      animate={isOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      style={{ width: '70%', height: '2px', background: 'hsl(var(--primary-glow))', marginLeft: 'auto' }}
    />
    <motion.div
      animate={isOpen ? { rotate: -45, y: -10 } : { rotate: 0, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ width: '100%', height: '2px', background: 'hsl(var(--primary-glow))', transformOrigin: 'center' }}
    />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scroll when side drawer is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <nav className="navbar glass-nav">
      <div className="container nav-container">
        <NavLink to="/" className="nav-brand" onClick={() => setIsOpen(false)} style={{ zIndex: 10001, position: 'relative' }}>
          <img src={brandLogo} alt="Logo" className="nav-icon" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
          <span className="heading-gradient">Resume_Analyzer</span>
        </NavLink>

        {/* Desktop Links */}
        <div className="nav-links desktop-only">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>About</NavLink>
          <NavLink to="/how-to-use" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>How to Use</NavLink>
          <NavLink to="/faq" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>FAQ</NavLink>
        </div>

        {/* Mobile Toggle Handle */}
        <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ zIndex: 10001, position: 'relative' }}>
          <AnimatedHamburger isOpen={isOpen} />
        </div>
      </div>

      {/* Mobile Animated Premium Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Full-screen Dark Overlay (Click to close) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              transition={{ duration: 0.3 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'rgba(0, 0, 0, 0.7)',
                backdropFilter: 'blur(8px)',
                zIndex: 9998,
                cursor: 'pointer'
              }}
            />

            {/* Floating Dropdown Card */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'fixed',
                top: '75px',
                right: '1px',
                width: '240px',
                background: 'rgba(20, 25, 40, 0.98)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                zIndex: 9999,
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <NavLink to="/" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? 'mobile-nav-item active' : 'mobile-nav-item')}>Home</NavLink>
              <NavLink to="/about" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? 'mobile-nav-item active' : 'mobile-nav-item')}>About Platform</NavLink>
              <NavLink to="/how-to-use" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? 'mobile-nav-item active' : 'mobile-nav-item')}>How to Use</NavLink>
              <NavLink to="/faq" onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? 'mobile-nav-item active' : 'mobile-nav-item')}>FAQ</NavLink>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
