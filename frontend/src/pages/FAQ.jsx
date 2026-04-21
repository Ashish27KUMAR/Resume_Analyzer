import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import './PageStyles.css';

const FAQ = () => {
  return (
    <div className="page-section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
           <h1 className="page-title heading-gradient">Frequently Asked Questions</h1>
           <p className="page-subtitle text-muted">A deep dive into everything you need to know about parsing limits and rules.</p>
        </div>
        
        <div className="faq-list">
          <FAQItem 
             question="What file formats are actually accepted by the backend?"
             answer="Currently, our Python parsing engine natively decodes the raw text from standard PDF formats perfectly. It can also interpret specific .docx formatting. PDF is highly recommended since it locks in visual boundaries natively."
             delay={0}
          />
          <FAQItem 
             question="Are my documents saved in a public database?"
             answer="Absolutely not. The parsed objects are strictly streamed temporarily over the application's RAM to supply the React state tree and are discarded seamlessly after processing."
             delay={0.1}
          />
          <FAQItem 
             question="How precise is the scoring algorithm?"
             answer="Our underlying heuristic engine grades candidate applications utilizing common enterprise HR parsing rule-sets focusing inherently on entity hits, exact skill matching, and standard chronological formatting detection."
             delay={0.2}
          />
          <FAQItem 
             question="Why is my accuracy score not 100%?"
             answer="The accuracy score actively measures how many required ATS fields (Name, Email, Phone, Skills, Education, Experience) were successfully scraped from the system architecture. Missing formatting headers can mask data!"
             delay={0.3}
          />
        </div>
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer, delay }) => (
   <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="glass-panel"
      style={{ padding: '30px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}
   >
      <div className="step-icon" style={{ borderRadius: '50%', background: 'transparent', border: '1px solid hsla(var(--primary), 0.3)' }}>
         <HelpCircle size={24} />
      </div>
      <div>
         <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'hsl(var(--text-main))' }}>{question}</h3>
         <p className="text-muted" style={{ lineHeight: '1.7' }}>{answer}</p>
      </div>
   </motion.div>
);

export default FAQ;
