import React from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Activity, LayoutTemplate } from 'lucide-react';
import './PageStyles.css';

const HowToUse = () => {
  return (
    <div className="page-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 className="page-title heading-gradient">How it Works</h1>
          <p className="page-subtitle text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Transforming standard documents into ATS gold requires three simple steps perfectly engineered for your workflow.
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel"
            style={{ padding: '40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <div className="step-icon" style={{ width: '80px', height: '80px', borderRadius: '24px', marginBottom: '24px' }}>
              <UploadCloud size={36} />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>1. Upload Your Resume</h3>
            <p className="text-muted" style={{ lineHeight: '1.6' }}>
              We support raw PDF and DOCX pipelines. Drop your file into the 3D analytical engine securely directly on the home dashboard.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel"
            style={{ padding: '40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', borderColor: 'hsla(var(--primary), 0.3)' }}
          >
            <div className="step-icon" style={{ width: '80px', height: '80px', borderRadius: '24px', marginBottom: '24px', background: 'hsla(var(--primary), 0.2)' }}>
              <Activity size={36} color="hsl(var(--primary-glow))" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>2. Data Extraction</h3>
            <p className="text-muted" style={{ lineHeight: '1.6' }}>
              Our Python FastAPI engine spins up spaCy's Named Entity Recognition to dynamically scrape experiences, constraints, and granular technical skill keywords.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel"
            style={{ padding: '40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <div className="step-icon" style={{ width: '80px', height: '80px', borderRadius: '24px', marginBottom: '24px' }}>
              <LayoutTemplate size={36} />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>3. Intelligent Dashboard</h3>
            <p className="text-muted" style={{ lineHeight: '1.6' }}>
              You are seamlessly redirected to an intuitive isolated data view indicating exactly what data an industry-standard ATS will see.
            </p>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default HowToUse;
