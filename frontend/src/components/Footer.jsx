import React from 'react';
import { NavLink } from 'react-router-dom';
import { Briefcase, Mail } from 'lucide-react';

const GithubIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.18-.3 6.5-1.5 6.5-7a4.6 4.6 0 0 0-1.2-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a12.1 12.1 0 0 0-6 0c-2.3-1.5-3.3-1.2-3.3-1.2a4.3 4.3 0 0 0-.1 3.2 4.6 4.6 0 0 0-1.2 3.2c0 5.5 3.3 6.7 6.5 7a4.8 4.8 0 0 0-1 3.03V22"></path>
    <path d="M9 20c-5.1 1.5-5.1-2.5-7-3"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-grid">
        <div className="footer-col brand-col">
          <h2 className="heading-gradient">Resume_Analyzer</h2>
          <p className="text-muted" style={{ marginTop: '12px', marginBottom: '30px', lineHeight: '1.6', maxWidth: '300px' }}>
            Empowering your career with intelligent AI-driven insights bridging the gap between your talent and Applicant Tracking Systems.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'footer-link active' : 'footer-link')}>About Platform</NavLink>
          <NavLink to="/how-to-use" className={({ isActive }) => (isActive ? 'footer-link active' : 'footer-link')}>How to Use</NavLink>
          <NavLink to="/faq" className={({ isActive }) => (isActive ? 'footer-link active' : 'footer-link')}>FAQ</NavLink>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/ashish-kumar-8059b5302/" target="_blank" rel="noopener noreferrer" className="social-icon"><LinkedinIcon size={20} /></a>
            <a href="https://github.com/Ashish27KUMAR" target="_blank" rel="noopener noreferrer" className="social-icon"><GithubIcon size={20} /></a>
            <a href="https://ashishxdev.vercel.app" target="_blank" rel="noopener noreferrer" className="social-icon"><Briefcase size={20} /></a>
            <a href="mailto:rishukumarchaurasiya44@gmail.com" className="social-icon"><Mail size={20} /></a>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ResumeAnalyzer System. Built for the modern job market.</p>
      </div>
    </footer>
  );
};

export default Footer;
