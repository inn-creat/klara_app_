import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      desc: 'Essential security scanning and monitoring for small businesses.',
      features: [
        'AI Security Scanning',
        'Vulnerability Reports',
        'Email Support'
      ],
      popular: false
    },
    {
      name: 'Pro',
      desc: 'Advanced protection with penetration testing and SOC monitoring.',
      features: [
        'Everything in Basic',
        'Penetration Testing',
        'SOC Monitoring',
        'AI Security Assistant'
      ],
      popular: false
    },
    {
      name: 'Business',
      desc: 'Full-suite cybersecurity for growing companies.',
      features: [
        'Everything in Pro',
        'Virtual CISO',
        'Dark Web Scanning',
        'Compliance Support',
        'Priority Support'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      desc: 'Custom solutions for enterprise-level security needs.',
      features: [
        'Everything in Business',
        'MDR (24/7 Response)',
        'ISO 27001 / SOC 2 / GDPR',
        'Dedicated Security Team',
        'Custom SLA'
      ],
      popular: false
    }
  ];

  return (
    <section 
      id="pricing"
      style={{ 
        backgroundColor: 'rgb(13,13,18)', 
        width: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        padding: '80px 20px', 
        boxSizing: 'border-box' 
      }}
    >
      {/* Localized Styles for Pricing Grid */}
      <style>{`
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          width: 100%;
        }

        .pricing-card {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding: 32px 24px;
          background-color: rgb(25,25,33);
          border: 1px solid rgba(227,227,254,0.08);
          border-radius: 16px;
          position: relative;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
        }

        .pricing-card:hover {
          transform: translateY(-5px);
          border-color: rgba(166, 131, 255, 0.25);
        }

        .pricing-card.popular-card {
          background-color: rgb(28,28,38);
          border: 1px solid rgba(166,131,255,0.4);
        }

        .pricing-card.popular-card:hover {
          border-color: rgba(166,131,255,0.7);
        }

        @media (max-width: 1199.98px) {
          .pricing-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 809.98px) {
          .pricing-grid {
            grid-template-columns: repeat(1, 1fr);
            gap: 24px;
          }
        }
      `}</style>

      <div style={{ width: '100%', maxWidth: '1180px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '48px' }}>
        
        {/* Header Title */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '7px 12px', backgroundColor: 'rgb(25,25,33)', border: '1px solid rgba(227,227,254,0.08)', borderRadius: '8px' }}>
            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path d="M 7.5 1 L 13.5 4.9 L 13.5 9.1 L 7.5 13 L 1.5 9.1 L 1.5 4.9 Z" stroke="rgb(99,100,117)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '14px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: '160%', color: 'rgb(99,100,117)', margin: 0 }}>Pricing</p>
          </div>
          <h2 style={{ fontFamily: 'var(--font-lausanne)', fontSize: '48px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: '112%', color: 'rgb(204,209,233)', textAlign: 'center', margin: 0 }}>Subscription Plans</h2>
          <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(99,100,117)', textAlign: 'center', maxWidth: '480px', margin: 0 }}>
            Tiered monthly packages including scanning, monitoring, and support — pick the plan that fits your business.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {plans.map((p, idx) => (
            <div 
              key={idx} 
              className={`pricing-card ${p.popular ? 'popular-card' : ''}`}
            >
              {p.popular && (
                <div 
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '4px 14px',
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, rgb(85,0,255), rgb(166,131,255))',
                    fontFamily: 'var(--font-lausanne)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#fff',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Most Popular
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.03em', color: 'rgb(204,209,233)', margin: 0 }}>{p.name}</p>
                <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '13px', lineHeight: '150%', color: 'rgb(99,100,117)', margin: 0 }}>{p.desc}</p>
              </div>

              {/* Features list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {p.features.map((feature, fIdx) => (
                  <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', flexShrink: 0, background: 'rgba(166,131,255,0.15)', border: '1px solid rgba(166,131,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="8" height="7" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4l2.5 2.5L9 1" stroke="rgb(166,131,255)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span style={{ fontFamily: 'var(--font-lausanne)', fontSize: '13px', color: 'rgba(204,209,233,0.8)' }}>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <a 
                href="#contact" 
                style={{
                  marginTop: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  background: p.popular ? 'linear-gradient(135deg, rgb(85,0,255), rgb(166,131,255))' : 'transparent',
                  border: p.popular ? 'none' : '1px solid rgba(227,227,254,0.15)',
                  fontFamily: 'var(--font-lausanne)',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: p.popular ? '#fff' : 'rgb(204,209,233)',
                  transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (!p.popular) {
                    e.currentTarget.style.backgroundColor = 'rgba(227, 227, 254, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(166, 131, 255, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!p.popular) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(227,227,254,0.15)';
                  }
                }}
              >
                Get Protected
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;
