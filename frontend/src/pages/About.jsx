import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, BrainCircuit, Rocket, Globe, Cpu, Briefcase, Mail } from 'lucide-react';
import devAvatar from '../assets/Ashish.JPG';
import './PageStyles.css';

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

const HoverButton = ({ icon, text, primary, href = "#" }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, y: -3 }}
      className={primary ? "btn-primary" : "btn-outline"}
      style={{
        padding: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: isHovered ? '10px' : '0px',
        boxShadow: primary ? '0 10px 20px hsla(var(--primary), 0.3)' : 'none',
        borderRadius: '50px',
        borderColor: primary ? 'transparent' : (isHovered ? 'hsla(var(--primary-glow), 0.5)' : 'transparent'),
        background: primary ? undefined : 'rgba(255,255,255,0.05)',
        transition: 'gap 0.3s ease, border-color 0.3s ease',
        cursor: 'pointer',
        textDecoration: 'none',
        color: 'inherit'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {icon}
      </div>
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{ overflow: 'hidden', whiteSpace: 'nowrap', fontWeight: '500' }}
      >
        {text}
      </motion.div>
    </motion.a>
  );
};

const About = () => {
  return (
    <div className="page-section">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '80px' }}>

        {/* Platform Overview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-panel content-glass"
          style={{ width: '100%', maxWidth: '1000px', textAlign: 'center', padding: '60px 40px' }}
        >
          <div className="badge" style={{ marginBottom: '20px', background: 'rgba(255,255,255,0.05)', border: '1px solid hsla(var(--primary-glow), 0.3)' }}>Our Mission</div>
          <h1 className="page-title heading-gradient" style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '30px' }}>Architecting the Future of Resumes</h1>

          <p className="text-muted" style={{ marginBottom: '24px', lineHeight: '1.8', fontSize: '1.15rem', maxWidth: '800px', margin: '0 auto 24px auto' }}>
            ResumeAnalyzer is an advanced analytical engine engineered to seamlessly bridge the gap between human talent and modern Applicant Tracking Systems (ATS).
          </p>
          <p className="text-muted" style={{ lineHeight: '1.8', marginBottom: '50px', fontSize: '1.15rem', maxWidth: '800px', margin: '0 auto 50px auto' }}>
            Powered by cutting-edge Natural Language Processing and deep learning tokenization, our platform aggressively maps key entities, extracts vital unstructured data, and provides you with the exact metrics hiring software is searching for.
          </p>

          {/* Tech Stack Horizontal Layout */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
            <motion.div whileHover={{ y: -5, scale: 1.05 }} className="about-tech-item glass-panel" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <BrainCircuit className="text-main" size={28} style={{ color: 'hsl(var(--primary-glow))' }} />
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ color: 'hsl(var(--text-main))', fontSize: '1rem', marginBottom: '2px' }}>spaCy</h4>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>NLP Engine</span>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -5, scale: 1.05 }} className="about-tech-item glass-panel" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Rocket className="text-main" size={28} style={{ color: 'hsl(var(--secondary))' }} />
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ color: 'hsl(var(--text-main))', fontSize: '1rem', marginBottom: '2px' }}>React Fiber</h4>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>3D Graphics</span>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -5, scale: 1.05 }} className="about-tech-item glass-panel" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Database className="text-main" size={28} style={{ color: 'hsl(var(--primary))' }} />
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ color: 'hsl(var(--text-main))', fontSize: '1rem', marginBottom: '2px' }}>FastAPI</h4>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>Python Async</span>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -5, scale: 1.05 }} className="about-tech-item glass-panel" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Cpu className="text-main" size={28} style={{ color: 'hsl(var(--primary-glow))' }} />
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ color: 'hsl(var(--text-main))', fontSize: '1rem', marginBottom: '2px' }}>Vite</h4>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>HMR Build</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Developer Section Horizontal Panoramic */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-panel content-glass dev-card"
          style={{ width: '100%', maxWidth: '1000px', padding: '60px 40px', background: 'linear-gradient(135deg, rgba(20,25,40,0.6) 0%, rgba(30,20,50,0.4) 100%)', position: 'relative', overflow: 'hidden' }}
        >
          <div className="dev-profile-block" style={{ display: 'flex', alignItems: 'center', gap: '60px', position: 'relative', zIndex: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            {/* Left side: Huge avatar */}
            <motion.div
              className="dev-avatar-wrapper"
              whileHover={{ scale: 1.05, rotate: -2 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ width: '250px', height: '250px', flexShrink: 0 }}
            >
              <img src={devAvatar} alt="Rishu Kumar" className="dev-photo" style={{ border: '4px solid hsla(var(--secondary), 0.8)', padding: '5px', background: 'rgba(0,0,0,0.6)', width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', zIndex: 2, position: 'relative' }} />
              <div className="dev-glow" style={{ filter: 'blur(50px)', opacity: '0.6', background: 'hsl(var(--secondary))', width: '150%', height: '150%', top: '-25%', left: '-25%' }}></div>
            </motion.div>

            {/* Right side: Information */}
            <div className="dev-info" style={{ textAlign: 'left', flex: 1, minWidth: '300px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <h2 className="heading-gradient" style={{ fontSize: '2.8rem', margin: 0 }}>Rishu Kumar</h2>
                <div className="badge" style={{ margin: 0, padding: '6px 16px', background: 'hsla(var(--secondary), 0.2)', color: 'hsl(var(--secondary))', border: 'none' }}>Lead Developer</div>
              </div>

              <h3 style={{ color: 'hsl(var(--text-main))', fontSize: '1.25rem', fontWeight: '400', marginBottom: '24px', letterSpacing: '1px' }}>Full Stack Engineer & AI Architect</h3>

              <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '32px' }}>
                Dedicated to building highly-performant, scalable AI backend architectures coupled with immersive, cutting-edge three-dimensional interactive user interfaces. Shaping the ecosystem to make recruitment transparent and driven by logic.
              </p>

              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {/* Premium Expanding Hover Links */}
                <HoverButton href="https://www.linkedin.com/in/ashish-kumar-8059b5302/" icon={<LinkedinIcon size={20} />} text="LinkedIn" primary={false} />
                <HoverButton href="https://github.com/Ashish27KUMAR" icon={<GithubIcon size={20} />} text="GitHub" primary={false} />
                <HoverButton href="https://ashishxdev.vercel.app" icon={<Briefcase size={20} />} text="Portfolio" primary={false} />
                <HoverButton href="mailto:rishukumarchaurasiya44@gmail.com" icon={<Mail size={20} />} text="Mail" primary={false} />
              </div>
            </div>
          </div>

          <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '40%', height: '120%', background: 'radial-gradient(circle, hsla(var(--primary-glow), 0.15) 0%, transparent 70%)', zIndex: 1, pointerEvents: 'none' }}></div>
        </motion.div>

      </div>
    </div>
  );
};

export default About;
