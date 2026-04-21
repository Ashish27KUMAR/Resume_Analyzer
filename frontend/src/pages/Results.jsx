import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, User, Code, Briefcase, GraduationCap, FolderDot, ArrowLeft } from 'lucide-react';
import './Results.css';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');

  // Verify that we have data coming from Home
  useEffect(() => {
    if (!location.state || !location.state.result) {
      navigate('/');
    }
  }, [location, navigate]);

  if (!location.state || !location.state.result) return null;

  const result = location.state.result;
  
  const sidebarLinks = [
    { id: 'all', icon: <LayoutDashboard size={18} />, label: 'All Details' },
    { id: 'contact', icon: <User size={18} />, label: 'Contact Info' },
    { id: 'skills', icon: <Code size={18} />, label: 'Skills' },
    { id: 'experience', icon: <Briefcase size={18} />, label: 'Experience' },
    { id: 'education', icon: <GraduationCap size={18} />, label: 'Education' },
    { id: 'projects', icon: <FolderDot size={18} />, label: 'Projects' }
  ];

  const renderContact = () => {
    const c = result.contact_info || {};
    return (
      <div className="data-card glass-panel">
        <h3 className="card-title">Contact Information</h3>
        <div className="card-content contact-grid">
          <div className="info-item">
            <span className="info-label">Full Name</span>
            <span className="info-value text-main">{c.name || 'Not Found'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Email Address</span>
            <span className="info-value text-main">{c.email || 'Not Found'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Phone Number</span>
            <span className="info-value text-main">{c.phone || 'Not Found'}</span>
          </div>
          {c.linkedin && (
             <div className="info-item">
               <span className="info-label">LinkedIn</span>
               <span className="info-value text-main"><a href={c.linkedin} target="_blank" rel="noreferrer" style={{color: 'hsl(var(--primary-glow))'}}>Profile Link</a></span>
             </div>
          )}
          {c.github && (
             <div className="info-item">
               <span className="info-label">GitHub</span>
               <span className="info-value text-main"><a href={c.github} target="_blank" rel="noreferrer" style={{color: 'hsl(var(--primary-glow))'}}>Profile Link</a></span>
             </div>
          )}
        </div>
      </div>
    );
  };

  const renderSkills = () => {
    const skills = result.skills || [];
    return (
      <div className="data-card glass-panel">
        <h3 className="card-title">Technical Skills</h3>
        <div className="card-content">
          {skills.length > 0 ? (
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <span key={index} className="skill-pill">{skill}</span>
              ))}
            </div>
          ) : (
            <p className="text-muted">No specific technical skills were confidently parsed by the engine.</p>
          )}
        </div>
      </div>
    );
  };

  const renderExperience = () => {
    const expList = result.experience || [];
    return (
      <div className="data-card glass-panel">
        <h3 className="card-title">Professional Experience</h3>
        <div className="card-content">
          {expList.length > 0 ? (
            <div className="timeline-view">
              {expList.map((exp, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-node"></div>
                  <div className="timeline-content">
                    <h4 className="xp-title">{exp.job_title}</h4>
                    <p className="xp-company text-muted">{exp.company}</p>
                    {exp.dates && <p className="xp-dates text-muted" style={{fontSize: '0.85rem'}}>{exp.dates}</p>}
                    {exp.description && <p className="xp-desc">{exp.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No experience history extracted.</p>
          )}
        </div>
      </div>
    );
  };

  const renderEducation = () => {
    const eduList = result.education || [];
    return (
      <div className="data-card glass-panel">
        <h3 className="card-title">Education Background</h3>
        <div className="card-content">
          {eduList.length > 0 ? (
            <div className="timeline-view">
              {eduList.map((edu, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-node"></div>
                  <div className="timeline-content">
                    <h4 className="xp-title">{edu.degree || 'Degree Unknown'}</h4>
                    <p className="xp-company text-muted">{edu.institution}</p>
                    {edu.dates && <p className="xp-dates text-muted" style={{fontSize: '0.85rem', marginTop: '4px'}}>{edu.dates}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No educational background extracted.</p>
          )}
        </div>
      </div>
    );
  };
  
  const renderProjects = () => {
    const projList = result.projects || [];
    if (activeTab !== 'all' && projList.length === 0) {
      return (
         <div className="data-card glass-panel">
            <h3 className="card-title">Projects</h3>
            <div className="card-content">
               <p className="text-muted">No individual projects extracted.</p>
            </div>
         </div>
      );
    }
    
    if (projList.length === 0) return null;
    
    return (
      <div className="data-card glass-panel">
        <h3 className="card-title">Projects</h3>
        <div className="card-content">
          {projList.map((proj, idx) => (
             <div key={idx} style={{marginBottom: idx === projList.length - 1 ? 0 : '20px', paddingBottom: idx === projList.length - 1 ? 0 : '20px', borderBottom: idx === projList.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)'}}>
                <h4 className="xp-title">{typeof proj === 'object' ? proj.title : proj}</h4>
                {typeof proj === 'object' && proj.description && <p className="xp-desc">{proj.description}</p>}
             </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="results-page">
      <div className="dashboard-container">
        
        {/* Sidebar */}
        <motion.aside 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="dashboard-sidebar glass-panel"
        >
          <div className="sidebar-header">
             <button className="btn-outline back-btn" onClick={() => navigate('/')}>
               <ArrowLeft size={16} /> Back to Upload
             </button>
             <div className="metrics-summary">
               <div className="metric-score heading-gradient">
                 {(result.evaluation_metrics?.accuracy * 100).toFixed(0)}%
               </div>
               <p className="text-muted" style={{fontSize: '0.8rem'}}>ATS Parsing Accuracy</p>
             </div>
          </div>
          
          <nav className="sidebar-nav">
            {sidebarLinks.map(link => (
              <button 
                key={link.id} 
                className={`sidebar-link ${activeTab === link.id ? 'active' : ''}`}
                onClick={() => setActiveTab(link.id)}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
          </nav>
        </motion.aside>

        {/* Main Content Pane */}
        <motion.main 
          initial={{ opacity: 0, x: 30 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="dashboard-content custom-scrollbar"
        >
          <div className="dashboard-header">
            <h1 className="heading-gradient">
              {activeTab === 'all' && "Comprehensive Review"}
              {activeTab === 'contact' && "Contact Information"}
              {activeTab === 'skills' && "Technical Skills Overview"}
              {activeTab === 'experience' && "Professional Experience"}
              {activeTab === 'education' && "Educational Background"}
              {activeTab === 'projects' && "Project Portfolio"}
            </h1>
            <p className="text-muted">Data securely extracted and validated by intelligent parsers.</p>
          </div>

          <div className="dashboard-scroll-area">
             {activeTab === 'all' && (
                <div className="all-view-grid">
                  {renderContact()}
                  {renderSkills()}
                  {renderExperience()}
                  {renderEducation()}
                  {renderProjects()}
                </div>
             )}
             
             {activeTab === 'contact' && renderContact()}
             {activeTab === 'skills' && renderSkills()}
             {activeTab === 'experience' && renderExperience()}
             {activeTab === 'education' && renderEducation()}
             {activeTab === 'projects' && renderProjects()}
          </div>
        </motion.main>

      </div>
    </div>
  );
};

export default Results;
