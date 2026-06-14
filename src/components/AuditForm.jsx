import React, { useState } from 'react';

const AuditForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.company) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
    // Reset form after submission
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 4000);
  };

  return (
    <div className="ef-wrapper">
      {/* Background neon glows and overlays */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundColor: '#050508', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: '100%', height: '40%', top: 0, left: 0, background: 'linear-gradient(to bottom, #050508 0%, transparent 100%)', zIndex: 2, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: '60%', height: '200%', left: '-10%', top: '-50%', background: 'radial-gradient(ellipse at center, rgba(85,0,255,0.3) 0%, rgba(153,0,255,0.15) 35%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: '60%', height: '200%', right: '-10%', top: '-50%', background: 'radial-gradient(ellipse at center, rgba(203,46,255,0.25) 0%, rgba(146,110,255,0.12) 35%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: '50%', height: '150%', left: '25%', top: '-25%', background: 'radial-gradient(ellipse at center, rgba(153,0,255,0.1) 0%, transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      </div>

      {/* Styled containers for layout */}
      <style>{`
        .ef-wrapper {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow: hidden;
          padding-bottom: 1px;
          background-color: #050508;
        }

        .ef-cta {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 80px;
          width: 100%;
          max-width: 1440px;
          padding: 80px 56px 60px;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }

        .contact-container {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          gap: 64px;
          width: 100%;
          position: relative;
          scroll-margin-top: 80px;
        }

        .contact-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-top: 8px;
          position: relative;
          z-index: 1;
        }

        .contact-form-panel {
          flex: 1;
          position: relative;
          z-index: 1;
          width: 100%;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
          background-color: rgba(255,255,255,0.03);
          border: 1px solid rgba(227,227,254,0.08);
          border-radius: 20px;
          padding: 32px;
          box-sizing: border-box;
          backdrop-filter: blur(8px);
        }

        .video-container {
          width: 100%;
          max-width: 880px;
          aspect-ratio: 16/9;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(166, 131, 255, 0.2);
          position: relative;
          box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.7);
        }

        @media (max-width: 809.98px) {
          .ef-cta {
            padding: 60px 24px 0;
            gap: 40px;
          }
          .contact-container {
            flex-direction: column;
            gap: 40px;
          }
          .contact-form-panel {
            width: 100%;
          }
          .contact-form {
            padding: 24px;
          }
        }
      `}</style>

      <div className="ef-cta">
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '56px', width: '100%', maxWidth: '1080px' }}>
          
          {/* YouTube Video Section */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(166,131,255,0.8)', margin: 0 }}>See It In Action</p>
              <h2 style={{ fontFamily: 'var(--font-lausanne)', fontSize: '40px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: '112%', color: 'rgb(255,255,255)', textAlign: 'center', margin: 0, maxWidth: '560px' }}>Watch how KLARA protects a real business</h2>
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.01em', lineHeight: '160%', color: 'rgba(255,255,255,0.6)', textAlign: 'center', margin: 0, maxWidth: '480px' }}>A 3-minute walkthrough of KLARA's AI security platform in action.</p>
            </div>
            
            <div className="video-container">
              <iframe 
                src="https://www.youtube.com/embed/VEQd-jmVs44?rel=0&amp;modestbranding=1" 
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }} 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen 
                title="Klara AI Demo"
              />
            </div>
          </div>

          {/* Contact Form Section */}
          <div id="contact" className="contact-container">
            {/* Mesh Background Grid SVG overlay */}
            <svg 
              viewBox="0 0 1812 671" 
              fill="none" 
              aria-hidden="true" 
              style={{ position: 'absolute', top: 0, left: '-186px', bottom: '-198px', right: '-186px', width: 'calc(100% + 372px)', height: 'calc(100% + 198px)', zIndex: 0, pointerEvents: 'none', flexShrink: 0 }}
            >
              <defs>
                <radialGradient id="ef_gp_r0" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(422 323) rotate(141.32) scale(224.812 299.749)">
                  <stop stopColor="white" stopOpacity="0.1" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="ef_gp_r1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1434 252) rotate(141.32) scale(224.812 299.749)">
                  <stop stopColor="white" stopOpacity="0.1" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <mask id="ef_gp_m0" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="71" width="800" height="600">
                  <rect y="71" width="800" height="600" fill="url(#ef_gp_r0)" fillOpacity="0.6" />
                </mask>
                <mask id="ef_gp_m1" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="1012" y="0" width="800" height="600">
                  <rect x="1012" width="800" height="600" fill="url(#ef_gp_r1)" fillOpacity="0.6" />
                </mask>
              </defs>
              <g mask="url(#ef_gp_m0)">
                <line x1="0.5" y1="71.5" x2="0.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="80.5" y1="71.5" x2="80.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="160.5" y1="71.5" x2="160.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="240.5" y1="71.5" x2="240.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="320.5" y1="71.5" x2="320.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="400.5" y1="71.5" x2="400.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="480.5" y1="71.5" x2="480.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="560.5" y1="71.5" x2="560.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="640.5" y1="71.5" x2="640.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="720.5" y1="71.5" x2="720.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="800.5" y1="71.5" x2="800.5" y2="670.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="71.5" x2="800.5" y2="71.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="151.5" x2="800.5" y2="151.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="231.5" x2="800.5" y2="231.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="311.5" x2="800.5" y2="311.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="391.5" x2="800.5" y2="391.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="471.5" x2="800.5" y2="471.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="551.5" x2="800.5" y2="551.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="0.5" y1="631.5" x2="800.5" y2="631.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
              </g>
              <g mask="url(#ef_gp_m1)">
                <line x1="1012.5" y1="0.5" x2="1012.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1092.5" y1="0.5" x2="1092.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1172.5" y1="0.5" x2="1172.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1252.5" y1="0.5" x2="1252.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1332.5" y1="0.5" x2="1332.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1412.5" y1="0.5" x2="1412.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1492.5" y1="0.5" x2="1492.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1572.5" y1="0.5" x2="1572.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1652.5" y1="0.5" x2="1652.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1732.5" y1="0.5" x2="1732.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="0.5" x2="1811.5" y2="599.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="0.5" x2="1012.5" y2="0.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="80.5" x2="1012.5" y2="80.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="160.5" x2="1012.5" y2="160.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="240.5" x2="1012.5" y2="240.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="320.5" x2="1012.5" y2="320.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="400.5" x2="1012.5" y2="400.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="480.5" x2="1012.5" y2="480.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
                <line x1="1811.5" y1="560.5" x2="1012.5" y2="560.5" stroke="rgba(255,255,255,0.06)" strokeLinecap="round" strokeDasharray="4 4" />
              </g>
            </svg>

            {/* Left Content Column */}
            <div className="contact-info">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(166,131,255,0.8)', margin: 0 }}> Operational Audit</p>
                <h2 style={{ fontFamily: 'var(--font-lausanne)', fontSize: '40px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: '112%', color: 'rgb(255,255,255)', margin: 0 }}> Request a Free AI & Automation Audit</h2>
                <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.01em', lineHeight: '160%', color: 'rgba(255,255,255,0.6)', margin: 0 }}>
                  Our team will analyze your existing manual bottlenecks and deliver a customized, vertical AI architecture blueprint showing where you can automate.
                </p>
              </div>

              {[
                'Results in 2–4 weeks',
                'No technical knowledge required',
                'Custom security roadmap included'
              ].map((text, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0, backgroundColor: 'rgba(166,131,255,0.15)', border: '1px solid rgba(166,131,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l2.5 2.5L9 1" stroke="rgb(166,131,255)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span style={{ fontFamily: 'var(--font-lausanne)', fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Right Card Panel: Glass Form */}
            <div className="contact-form-panel">
              <form onSubmit={handleSubmit} className="contact-form">
                {submitted ? (
                  <div style={{ padding: '40px 10px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(30,212,100,0.15)', border: '1px solid var(--green-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--green-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-lausanne)', fontSize: '20px', color: '#fff', margin: 0 }}>Audit Request Submitted!</h3>
                    <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>We will analyze your details and get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Name *</label>
                        <input 
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Smith" 
                          style={{ width: '100%', padding: '10px 14px', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(227,227,254,0.1)', borderRadius: '10px', color: 'rgb(204,209,233)', fontFamily: 'var(--font-lausanne)', fontSize: '14px', outline: 'none' }} 
                        />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Email *</label>
                        <input 
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com" 
                          style={{ width: '100%', padding: '10px 14px', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(227,227,254,0.1)', borderRadius: '10px', color: 'rgb(204,209,233)', fontFamily: 'var(--font-lausanne)', fontSize: '14px', outline: 'none' }} 
                        />
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Company *</label>
                      <input 
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company name" 
                        style={{ width: '100%', padding: '10px 14px', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(227,227,254,0.1)', borderRadius: '10px', color: 'rgb(204,209,233)', fontFamily: 'var(--font-lausanne)', fontSize: '14px', outline: 'none' }} 
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>What do you want to protect?</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4" 
                        placeholder="Tell us about your business and main security concerns..." 
                        style={{ width: '100%', padding: '10px 14px', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(227,227,254,0.1)', borderRadius: '10px', color: 'rgb(204,209,233)', fontFamily: 'var(--font-lausanne)', fontSize: '14px', outline: 'none', resize: 'none' }} 
                      />
                    </div>

                    {error && <p style={{ color: 'rgb(255,106,80)', fontFamily: 'var(--font-lausanne)', fontSize: '12px', margin: 0 }}>{error}</p>}

                    <button 
                      type="submit"
                      style={{ padding: '14px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, rgb(85,0,255), rgb(166,131,255))', fontFamily: 'var(--font-lausanne)', fontSize: '15px', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      Book My Free Security Audit →
                    </button>
                    <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '12px', color: 'rgba(255,255,255,0.3)', margin: 0, textAlign: 'center' }}>No commitment. No credit card. 100% free.</p>
                  </>
                )}
              </form>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default AuditForm;
