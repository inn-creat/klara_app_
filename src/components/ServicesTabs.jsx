import React, { useState, useEffect } from 'react';

const ServicesTabs = () => {
  const [activeTab, setActiveTab] = useState(0); // 0 to 5
  
  // Calculator State (for Tab 3)
  const [employees, setEmployees] = useState(10);
  const [revenue, setRevenue] = useState(500000);
  const [process, setProcess] = useState('sales'); // sales, support, operations, marketing, finance

  // Handle hash navigation for direct section/tab access
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#compliance') {
        setActiveTab(3); // Index 3 is 'Compliance & Consulting'
      } else if (hash === '#services') {
        setActiveTab(0);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run on mount in case page loads with hash
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Calculator logic
  const calculateROI = () => {
    let multiplier = 1.0;
    let percentBonus = 0;
    
    switch (process) {
      case 'sales': // Security Scanning
        multiplier = 1.0;
        percentBonus = 0;
        break;
      case 'support': // SOC Monitoring
        multiplier = 1.25;
        percentBonus = 12;
        break;
      case 'operations': // Penetration Testing
        multiplier = 1.1;
        percentBonus = 5;
        break;
      case 'marketing': // Compliance & Consulting
        multiplier = 0.85;
        percentBonus = -5;
        break;
      case 'finance': // Infrastructure Security
        multiplier = 1.15;
        percentBonus = 8;
        break;
      default:
        break;
    }
    
    const automatablePercent = Math.min(85, Math.max(30, 35 + Math.round(employees * 0.3) + percentBonus));
    const estimatedSavings = Math.round((employees * 1500 + revenue * 0.0384) * multiplier);
    
    return {
      percent: automatablePercent,
      savings: estimatedSavings.toLocaleString('en-US')
    };
  };

  const calcResults = calculateROI();

  const servicesData = [
    {
      title: 'AI Workflow Automation',
      shortDesc: 'Connect disparate software systems into unified, autonomous pipelines that execute sequential operations without human intervention.',
      longDesc: 'Connect disparate software systems into unified, autonomous pipelines that execute sequential operations without human intervention.',
      icon: (
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none" style={{ width: '60%', height: '60%' }}>
          <path fillRule="evenodd" clipRule="evenodd" d="M2.625.5C1.589.5.75 1.34.75 2.375v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V11.75A3.75 3.75 0 0 0 13.5 8h-1.875A1.875 1.875 0 0 1 9.75 6.125V4.25A3.75 3.75 0 0 0 6 .5H2.625ZM4.5 14a.75.75 0 0 1 .75-.75h7.5a.75.75 0 1 1 0 1.5h-7.5A.75.75 0 0 1 4.5 14Zm.75 2.25a.75.75 0 1 0 0 1.5H9a.75.75 0 1 0 0-1.5H5.25Z" fill="currentColor" />
          <path d="M9.97.816a5.23 5.23 0 0 1 1.28 3.434v1.875c0 .207.168.375.375.375H13.5a5.23 5.23 0 0 1 3.434 1.28A9.77 9.77 0 0 0 9.97.815Z" fill="currentColor" opacity="0.6" />
        </svg>
      ),
      list: [
        'Multi-agent task handoffs',
        'Dynamic prompt routing',
        'Failover loop control',
        
      ],
      graphic: null
    },
    {
      title: 'Custom AI Agents',
      shortDesc: 'Proprietary agents custom-trained on your proprietary business manuals, data tables, and client communication logs',
      longDesc: 'Custom AI agents designed to understand your unique business context and provide tailored security insights.',
      icon: (
        <svg width="16" height="22" viewBox="0 0 16 22" fill="none" style={{ width: '60%', height: '60%' }}>
          <path fillRule="evenodd" clipRule="evenodd" d="M13 0a3 3 0 0 1 3 3v16a1 1 0 0 1-1.625.78l-1.875-1.5-1.875 1.5a1 1 0 0 1-1.332-.073L8 18.414l-1.293 1.293a1 1 0 0 1-1.332.074L3.5 18.28l-1.875 1.5A1 1 0 0 1 0 19V3a3 3 0 0 1 3-3h10ZM8 10H5a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2Zm3-4H5a1 1 0 0 0-.117 1.993L5 8h6a1 1 0 0 0 .117-1.993L11 6Z" fill="currentColor" />
        </svg>
      ),
      list: [
        'Cognitive reasoning engines',
        'Autonomous web research',
        'Contextual drafts'
      ],
      graphic: null
    },
    {
      title: 'CRM & Data Integration',
      shortDesc: 'Real-time synchronization between legacy databases, modern CRMs (HubSpot, Salesforce), and billing networks (Stripe)',
      longDesc: 'Real-time synchronization between legacy databases, modern CRMs (HubSpot, Salesforce), and billing networks (Stripe)',
      icon: (
        <svg width="19" height="22" viewBox="0 0 19 22" fill="none" style={{ width: '60%', height: '60%' }}>
          <path d="M14.79 22c-.42-.17-.72-.55-.79-1-.05-.26 0-.44.4-1.16 1.5-2.7 2.27-5.75 2.23-8.84.04-3-.69-5.93-2.13-8.56-.21-.44-.4-.86-.56-1.31.06-.38.25-.73.56-.94.45-.24 1-.19 1.41.09.28.36.52.72.72 1.14A21.398 21.398 0 0 1 18.8 8c.23 1.81.26 3.65.09 5.47-.31 2.34-1 4.6-2.06 6.71-.64 1.28-1 1.82-1.38 1.82h-.66Zm-4.36-2.21c-.57-.16-.93-.74-.81-1.32 0-.12.31-.67.59-1.23 1.18-2.27 1.69-4.83 1.46-7.38-.14-1.83-.67-3.61-1.54-5.22-.63-1.26-.67-1.46-.3-2 .44-.49 1.17-.56 1.71-.14.72 1.06 1.29 2.22 1.71 3.44 1.28 3.79 1.08 7.92-.56 11.56-.84 1.89-1.43 2.5-2.26 2.24v.05Zm-4.5-2.23a1.31 1.31 0 0 1-.73-.86c0-.2 0-.46.45-1.26a8.99 8.99 0 0 0 0-8.68C5 5.5 5 5.24 5.53 4.76c.19-.22.47-.33.77-.29.64 0 1 .31 1.54 1.44A10.5 10.5 0 0 1 9.12 11c.04 1.81-.4 3.61-1.27 5.2-.54 1.05-.81 1.3-1.35 1.39-.19.02-.39 0-.57-.09v.06Zm-4.21-2.13c-.33-.16-.59-.43-.72-.78-.1-.35 0-.65.4-1.29.5-.68.74-1.52.69-2.36.07-.85-.16-1.69-.65-2.39A6 6 0 0 1 1 7.82c-.11-.63.31-1.23 1-1.35.54-.1.92.13 1.42.89a6.62 6.62 0 0 1 0 7.27c-.51.77-1.09 1-1.69.8h-.01Z" fill="currentColor" />
        </svg>
      ),
      list: [
        'Bidirectional sync pipelines',
        'Zero-latency ETL loops',
        'Automated data enrichment',
        
      ],
      graphic: null
    },
    {
      title: 'Strategy & Architecture',
      shortDesc: 'Deep operational discovery audits where we design your custom vertical AI blueprints before writing a single line of code.',
      longDesc: 'Deep operational discovery audits where we design your custom vertical AI blueprints before writing a single line of code.',
      icon: (
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none" style={{ width: '60%', height: '60%' }}>
          <path d="M21.093 0a2.156 2.156 0 0 0-2.067 2.766L15.68 6.11a2.15 2.15 0 0 0-1.36 0l-2.48-2.48a2.155 2.155 0 0 0-3.036-2.472 2.156 2.156 0 0 0-1.14 2.471l-4.15 4.147a2.16 2.16 0 1 0 1.459 1.458L9.069 5.14a2.15 2.15 0 0 0 1.36 0l2.48 2.481a2.156 2.156 0 1 0 4.178 0l3.397-3.396A2.156 2.156 0 1 0 21.094 0Z" fill="currentColor" />
        </svg>
      ),
      list: [
        'FTE-redundancy reports',
        'Bottleneck analysis',
        'ROI-projection models',
        
      ],
      graphic: null,
      isCalculator: true
    },
    {
      title: 'Core Vertical Optimization',
      shortDesc: 'Niche-tailored AI presets engineered for complex sectors including Logistics, Real Estate, B2B SaaS, and Law.',
      longDesc: 'Niche-tailored AIroactive threat intelligence to ensure your business continues operating after any attack — and to detect threats before they strike.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield" aria-hidden="true" style={{ width: '60%', height: '60%' }}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </svg>
      ),
      list: [
        'Sector compliance engines',
        'Standardized document parsing',
        'Legacy system API wraps'
      ],
      graphic: null
    },
    {
      title: 'Enterprise Guardrails',
      shortDesc: 'Top-tier data privacy and model compliance mechanisms ensuring zero data leakage and secure, audited execution.',
      longDesc: 'Top-tier data privacy and model compliance mechanisms ensuring zero data leakage and secure, audited execution.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ width: '60%', height: '60%' }}>
          <path d="M5.5.5h-5v5h2v-3h3v-2Zm16 0h-5v2h3v3h2v-5Zm-4.445 5.841L11 2.845 4.945 6.341 11 9.835l6.055-3.494Zm1.006 1.729L12 11.567v7.01l6.063-3.5-.002-7.007ZM9.999 18.577v-7.01l-6.06-3.498-.002 7.008 6.062 3.5ZM2.5 19.5v-3h-2v5h5v-2h-3Zm19 2v-5h-2v3h-3v2h5Z" fill="currentColor" />
        </svg>
      ),
      list: [
        'HIPAA & GDPR readiness',
        'PII scrubbing layers',
        'Human-in-the-loop switches'
      ],
      graphic: null
    }
  ];

  // Helper to render Tab 3 Calculator Graphic
  const renderCalculator = () => (
    <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(227,227,254,0.06)', backgroundColor: '#050508' }}>
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '20px', padding: '32px', boxSizing: 'border-box', justifyContent: 'center' }}>
        
        {/* Form Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'row', gap: '12px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgb(99,100,117)' }}>Employees</label>
              <input 
                type="number" 
                min="1" 
                style={{ width: '100%', padding: '8px 12px', boxSizing: 'border-box', backgroundColor: 'rgb(13,13,18)', border: '1px solid rgba(227,227,254,0.1)', borderRadius: '8px', color: 'rgb(204,209,233)', fontFamily: 'var(--font-lausanne)', fontSize: '14px', outline: 'none' }} 
                value={employees}
                onChange={(e) => setEmployees(Math.max(1, parseInt(e.target.value) || 0))}
              />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgb(99,100,117)' }}>Annual Revenue ($)</label>
              <input 
                type="number" 
                min="0" 
                step="10000" 
                style={{ width: '100%', padding: '8px 12px', boxSizing: 'border-box', backgroundColor: 'rgb(13,13,18)', border: '1px solid rgba(227,227,254,0.1)', borderRadius: '8px', color: 'rgb(204,209,233)', fontFamily: 'var(--font-lausanne)', fontSize: '14px', outline: 'none' }} 
                value={revenue}
                onChange={(e) => setRevenue(Math.max(0, parseInt(e.target.value) || 0))}
              />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgb(99,100,117)' }}>Main Process to Automate</label>
            <select 
              style={{ width: '100%', padding: '8px 12px', boxSizing: 'border-box', backgroundColor: 'rgb(13,13,18)', border: '1px solid rgba(227,227,254,0.1)', borderRadius: '8px', color: 'rgb(204,209,233)', fontFamily: 'var(--font-lausanne)', fontSize: '14px', outline: 'none', cursor: 'pointer' }}
              value={process}
              onChange={(e) => setProcess(e.target.value)}
            >
              <option value="sales">Security Scanning</option>
              <option value="support">SOC Monitoring</option>
              <option value="operations">Penetration Testing</option>
              <option value="marketing">Compliance &amp; Consulting</option>
              <option value="finance">Infrastructure Security</option>
            </select>
          </div>
        </div>

        {/* Results Panels */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: '12px', width: '100%' }}>
          <div className="calc-result-box" style={{ flex: 1, padding: '16px', borderRadius: '10px', background: 'linear-gradient(135deg, rgba(85,0,255,0.15), rgba(166,131,255,0.08))', border: '1px solid rgba(166,131,255,0.2)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontFamily: 'var(--font-lausanne)', fontSize: '28px', fontWeight: 700, color: 'rgb(166,131,255)', letterSpacing: '-0.03em' }}>{calcResults.percent}%</span>
            <span style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgb(99,100,117)' }}>work automatable</span>
          </div>
          <div className="calc-result-box" style={{ flex: 1, padding: '16px', borderRadius: '10px', background: 'linear-gradient(135deg, rgba(30,212,100,0.1), rgba(23,189,95,0.06))', border: '1px solid rgba(30,212,100,0.2)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontFamily: 'var(--font-lausanne)', fontSize: '22px', fontWeight: 700, color: 'rgb(30,212,100)', letterSpacing: '-0.03em' }}>${calcResults.savings}</span>
            <span style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgb(99,100,117)' }}>estimated yearly savings from breach prevention</span>
          </div>
        </div>

        <a href="#contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 24px', borderRadius: '10px', textDecoration: 'none', background: 'linear-gradient(135deg, rgb(85,0,255), rgb(166,131,255))', fontFamily: 'var(--font-lausanne)', fontSize: '14px', fontWeight: 600, color: '#fff' }}>Get My Free Security Audit</a>
      </div>
    </div>
  );

  return (
    <section id="services" className="ep-section" style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#050508', padding: '100px 20px', boxSizing: 'border-box' }}>
      {/* Anchor for direct Compliance navigation */}
      <div id="compliance" style={{ position: 'absolute', top: 0 }} />
      
      <style>{`
        .ep-inner {
          width: 100%;
          max-width: 1200px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 64px;
        }

        .ep-tabs-container {
          display: flex;
          flex-direction: column;
          gap: 40px;
          width: 100%;
        }

        .ep-tabbar {
          display: flex;
          flex-direction: row;
          gap: 12px;
          width: 100%;
          justify-content: center;
        }

        .ep-panel {
          display: flex;
          flex-direction: row;
          align-items: stretch;
          gap: 60px;
          padding: 64px;
          background-color: rgba(227, 227, 254, 0.02);
          border: 1px solid rgba(227, 227, 254, 0.08);
          border-radius: 24px;
          width: 100%;
          box-sizing: border-box;
        }

        .ep-text-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .ep-image-wrap {
          flex: 1.3;
          background-color: #050508;
          border-radius: 16px;
          border: 1px solid rgba(227, 227, 254, 0.06);
          overflow: hidden;
          display: flex;
          align-items: stretch;
          min-height: 480px;
        }

        .tab-button-active {
          background-color: rgba(227, 227, 254, 0.04) !important;
          box-shadow: inset 0 0 0 1px rgba(166, 131, 255, 0.3) !important;
        }

        .ep-accordion {
          display: none;
          width: 100%;
          flex-direction: column;
          gap: 16px;
        }

        .ep-acc-item {
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(227, 227, 254, 0.08);
          border-radius: 20px;
          overflow: hidden;
          transition: border-color 0.3s ease, background-color 0.3s ease;
        }

        .ep-acc-item.active {
          border-color: rgba(166, 131, 255, 0.3);
          background-color: rgba(227, 227, 254, 0.04);
        }

        .ep-acc-header {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          padding: 24px 20px;
          width: 100%;
          background: transparent;
          border: none;
          cursor: pointer;
          outline: none;
        }

        @media (max-width: 1199.98px) {
          .ep-tabbar, .ep-panel {
            display: none !important;
          }
          .ep-accordion {
            display: flex !important;
          }
          .ep-inner { gap: 40px; }
          .ep-section { padding: 60px 20px !important; }
        }
      `}</style>
      <div className="ep-inner">
        
        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', width: '100%' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '7px 12px', backgroundColor: 'rgb(25,25,33)', border: '1px solid rgba(227,227,254,0.08)', borderRadius: '8px' }}>
            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path d="M 7.5 1 L 13.5 4.9 L 13.5 9.1 L 7.5 13 L 1.5 9.1 L 1.5 4.9 Z" stroke="rgb(99,100,117)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '14px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: '160%', color: 'rgb(99, 100, 117)', margin: 0 }}>Klara Platform</p>
          </div>
          <h2 className="ep-heading" style={{ fontFamily: 'var(--font-lausanne)', fontSize: '48px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: '112%', color: 'rgb(204, 209, 233)', textAlign: 'center', maxWidth: '760px', margin: 0, textWrap: 'balance' }}>Core Services &amp; Solutions — all in one platform</h2>
        </div>

        {/* 1. Desktop Tab Bar Layout (Display: flex on Desktop, none on Tablet/Mobile) */}
        <div className="ep-tabs-container">
          <div className="ep-tabbar">
            {servicesData.map((s, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={activeTab === idx ? 'tab-button-active' : ''}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '18px',
                  flex: 1,
                  padding: '20px 16px',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: 'transparent',
                  boxShadow: 'none',
                  transition: 'background 0.15s, box-shadow 0.15s'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '12px', width: '100%' }}>
                  <div 
                    className={activeTab === idx ? 'tab-icon-active' : ''}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      color: activeTab === idx ? '#fff' : 'rgb(144, 149, 164)',
                      backgroundColor: 'rgb(25,25,33)',
                      boxShadow: '0px 1px 3px 0px rgba(0,0,0,0.4), 0px 0px 0px 1px rgba(227,227,254,0.1), inset 0px -2.4px 0px 0px rgba(0,0,0,0.3)'
                    }}
                  >
                    {s.icon}
                  </div>
                  <p style={{ flex: '1 0 0', fontFamily: 'var(--font-lausanne)', fontSize: '16px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: '120%', color: 'rgb(204, 209, 233)', margin: 0, whiteSpace: 'pre-line', wordBreak: 'break-word', textAlign: 'left' }}>
                    {s.title}
                  </p>
                </div>
                <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '14px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(99, 100, 117)', margin: 0, width: '100%', textAlign: 'left', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {s.shortDesc}
                </p>
              </button>
            ))}
          </div>

          {/* Active Tab Panel details */}
          <div className="ep-panel">
            {activeTab >= 0 && servicesData[activeTab] && (
              <>
                <div className="ep-text-col">
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: (servicesData[activeTab].graphic || servicesData[activeTab].isCalculator) ? 'flex-start' : 'center', 
                    textAlign: (servicesData[activeTab].graphic || servicesData[activeTab].isCalculator) ? 'left' : 'center',
                    gap: '48px', 
                    width: '100%' 
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: (servicesData[activeTab].graphic || servicesData[activeTab].isCalculator) ? '100%' : '600px' }}>
                      <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '32px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: '112%', color: 'rgb(204, 209, 233)', margin: 0, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>
                        {servicesData[activeTab].title}
                      </p>
                      <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(99, 100, 117)', margin: 0, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>
                        {servicesData[activeTab].longDesc}
                      </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: (servicesData[activeTab].graphic || servicesData[activeTab].isCalculator) ? '100%' : '600px' }}>
                      {servicesData[activeTab].list.map((item, index) => (
                        <div key={index} style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', justifyContent: (servicesData[activeTab].graphic || servicesData[activeTab].isCalculator) ? 'flex-start' : 'center', gap: '16px', width: '100%' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '4px', flexShrink: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'rgba(166,131,255,0.2)', padding: '4px' }}>
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'rgb(166,131,255)', flexShrink: 0 }} />
                            </div>
                          </div>
                          <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(204, 209, 233)', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {(servicesData[activeTab].isCalculator || servicesData[activeTab].graphic) && (
                  <div className="ep-image-wrap">
                    {servicesData[activeTab].isCalculator ? renderCalculator() : servicesData[activeTab].graphic}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* 2. Tablet/Mobile Accordion Layout (Display: none on Desktop, flex on Tablet/Mobile) */}
        <div className="ep-accordion">
          {servicesData.map((s, idx) => (
            <div key={idx} className={`ep-acc-item ${activeTab === idx ? 'active' : ''}`}>
              <div className="ep-acc-inner">
                
                {/* Accordion Trigger Header */}
                <button 
                  onClick={() => setActiveTab(activeTab === idx ? -1 : idx)}
                  className="ep-acc-header"
                >
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', flex: 1 }}>
                    <div 
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        color: activeTab === idx ? '#fff' : 'rgb(144, 149, 164)',
                        backgroundColor: 'rgb(25,25,33)',
                        boxShadow: '0px 1px 3px 0px rgba(0,0,0,0.4), 0px 0px 0px 1px rgba(227,227,254,0.1), inset 0px -2.4px 0px 0px rgba(0,0,0,0.3)'
                      }}
                    >
                      {s.icon}
                    </div>
                    <p style={{ fontFamily: 'var(--font-lausanne)', fontWeight: 500, fontSize: '16px', letterSpacing: '-0.03em', lineHeight: '120%', color: 'rgb(204, 209, 233)', margin: 0 }}>
                      {s.title}
                    </p>
                  </div>
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 20 20" 
                    fill="none" 
                    aria-hidden="true" 
                    style={{ flexShrink: 0, transition: 'transform 0.2s ease', transform: activeTab === idx ? 'rotate(0deg)' : 'rotate(180deg)' }}
                  >
                    <path d="M10 8.99984L6.16667 12.8332L5 11.6665L10 6.6665L15 11.6665L13.8333 12.8332L10 8.99984Z" fill="rgb(204,209,233)" />
                  </svg>
                </button>

                {/* Accordion Expandable Panel Body */}
                <div 
                  className="ep-acc-body" 
                  style={{ maxHeight: activeTab === idx ? '1000px' : '0px', transition: 'max-height 0.35s ease-in-out' }}
                >
                  <div style={{ padding: '0 16px 20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '14px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(99, 100, 117)', margin: 0 }}>
                      {s.shortDesc}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '22px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: '112%', color: 'rgb(204, 209, 233)', margin: 0 }}>
                        {s.title}
                      </p>
                      <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '15px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(99, 100, 117)', margin: 0 }}>
                        {s.longDesc}
                      </p>
                    </div>
                    
                    {/* List Items */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {s.list.map((item, index) => (
                        <div key={index} style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '4px', flexShrink: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'rgba(166,131,255,0.2)', padding: '4px' }}>
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'rgb(166,131,255)', flexShrink: 0 }} />
                            </div>
                          </div>
                          <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '14px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(204, 209, 233)', margin: 0 }}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Accordion Graphic Widget */}
                    {(s.isCalculator || s.graphic) && (
                      <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(227,227,254,0.06)', backgroundColor: '#050508' }}>
                        {s.isCalculator ? renderCalculator() : s.graphic}
                      </div>
                    )}

                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesTabs;
