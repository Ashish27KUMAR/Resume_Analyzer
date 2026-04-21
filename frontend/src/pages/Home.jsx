import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Cpu, Zap, BadgeCheck, Upload, AlertCircle, CheckCircle } from 'lucide-react';

const Home = () => {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      // Automatically detect and bind to the cloud Render endpoint when deployed on Vercel
      const API_BASE = import.meta.env.VITE_API_URL || 'https://resumeradar-q2wj.onrender.com';
      const req = await fetch(`${API_BASE}/parse`, { method: 'POST', body: formData });
      if (!req.ok) throw new Error("Failed to parse resume");

      const resData = await req.json();

      setLoading(false);
      setSuccess(true);

      // Play success animation for 2 seconds, then navigate
      setTimeout(() => {
        navigate('/results', { state: { result: resData } });
      }, 2000);

    } catch (err) {
      setError("An error occurred while communicating with the parser engine.");
      console.error(err);
      setLoading(false);
    }
    e.target.value = null; // reset input
  };

  return (
    <div className="home-page section">
      <div className="container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text-block"
          >
            <div className="badge glass-panel">AI-Powered Resume Scoring</div>
            <h1 className="hero-title">
              Elevate your career with <br />
              <span className="heading-gradient text-glow">Intelligent Analysis</span>
            </h1>
            <p className="hero-subtitle text-muted">
              Unlock your true potential. Our advanced NLP engine parses, analyzes, and scores your resume against industry standards in seconds.
            </p>
            <div className="hero-cta">
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleUpload}
                accept=".pdf,.docx"
              />
              <button
                className="btn-primary glow-effect"
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                onClick={() => fileInputRef.current?.click()}
                disabled={loading || success}
              >
                <Upload size={18} />
                {loading ? "Analyzing..." : success ? "Redirecting..." : "Upload Resume"}
              </button>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-badge" style={{ marginTop: '20px', color: '#ef4444', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <AlertCircle size={16} /> {error}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-visual glass-panel animate-float"
          >
            <AnimatePresence mode="wait">
              {!loading && !success ? (
                <motion.div key="scanner" exit={{ opacity: 0 }} className="mock-scanner">
                  <div className="scanner-line"></div>
                  <FileText className="doc-icon" size={64} />
                  <div className="scan-data">
                    <div className="data-bar" style={{ width: '80%' }}></div>
                    <div className="data-bar" style={{ width: '60%' }}></div>
                    <div className="data-bar" style={{ width: '90%' }}></div>
                  </div>
                </motion.div>
              ) : loading ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="loading-state">
                  <div className="spinner"></div>
                  <h3 className="heading-gradient" style={{ marginTop: '24px' }}>Extracting Insights</h3>
                  <p className="text-muted" style={{ marginTop: '8px' }}>Our AI models are scanning your structure...</p>
                </motion.div>
              ) : (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.5, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5 }} className="success-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ color: 'hsl(var(--primary-glow))' }}>
                    <CheckCircle size={80} />
                  </div>
                  <h2 className="heading-gradient" style={{ marginTop: '20px' }}>Analysis Successful!</h2>
                  <p className="text-muted">Preparing your custom dashboard...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="features-grid">
          <FeatureCard
            icon={<Cpu />}
            title="Advanced NLP Engine"
            desc="Extracts entities, skills, and experience with high precision."
          />
          <FeatureCard
            icon={<Zap />}
            title="Instant Scoring"
            desc="Get immediate feedback on formatting and keyword optimization."
          />
          <FeatureCard
            icon={<BadgeCheck />}
            title="Industry Standards"
            desc="Scoring algorithms aligned with top tier hiring practices."
          />
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="feature-card glass-panel"
  >
    <div className="feature-icon">{icon}</div>
    <h3>{title}</h3>
    <p className="text-muted">{desc}</p>
  </motion.div>
);

export default Home;
