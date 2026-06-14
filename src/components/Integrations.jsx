import React from 'react';

const Integrations = () => {
  const highlightItems = [
    { title: 'AI Automation', desc: 'Smart scanning and reporting.' },
    { title: 'Cybersecurity Services', desc: 'End-to-end technical solutions.' },
    { title: 'Monitoring & Defense', desc: '24/7 system oversight.' },
    { title: 'Consulting & Incident Response', desc: 'Expert guidance and crisis management.' }
  ];

  const integrationCards = [
    {
      title: 'CRM',
      desc: 'Connect your CRM so AI agents work with live customer data automatically.',
      logos: [
        'https://framerusercontent.com/images/fv5mI72gmml6EW2sl1aAFkMYnXo.svg',
        'https://framerusercontent.com/images/UUgJWEBtM7f5Gh5OeWBIHedX7s.png?scale-down-to=512',
        'https://framerusercontent.com/images/wzxRLuJelUg6o1KW6ZqdHvB0.png'
      ]
    },
    {
      title: 'Communication',
      desc: 'Deploy AI agents across Slack, email, and chat in minutes.',
      logos: [
        'https://framerusercontent.com/images/Tf3KQxneFlXJWPDpYbt5djrKSU.svg?width=56&height=56',
        'https://framerusercontent.com/images/Q02VoCM9gB4JmZPsyoa7tWMqc.svg?width=60&height=60',
        'https://framerusercontent.com/images/m9HakX6bKgJDvsRZ0LX9ugoDfI.svg?width=56&height=56'
      ]
    },
    {
      title: 'Automation',
      desc: 'Plug into your existing automation stack without rebuilding anything.',
      logos: [
        'https://framerusercontent.com/images/YXGmzTr9ry9wgr72usrScajpRmQ.svg?width=56&height=56',
        'https://framerusercontent.com/images/gDPaLRkHmCnYOVeyDvRLAno48Fs.svg?width=58&height=58',
        'https://framerusercontent.com/images/ZscFHWm5fqEuHdq3eJqPgKhfA.svg?width=56&height=56'
      ]
    },
    {
      title: 'Analytics',
      desc: 'Feed your data tools directly into AI-powered insights and reporting.',
      logos: [
        'https://framerusercontent.com/images/Xdvo1wifFNkBbcBTuNHut9qWWo.png?width=168&height=168',
        'https://framerusercontent.com/images/52I5rqdPkMhcg1LhHlIwBHOA3M.png?width=174&height=174',
        'https://framerusercontent.com/images/pV0Et3lUlV0nFbuKaYIOa5As0CQ.png?width=168&height=168'
      ]
    },
    {
      title: 'Payments',
      desc: 'Automate billing and payment workflows with zero manual effort.',
      logos: [
        'https://framerusercontent.com/images/Y25CzULMHUZo9O7kIN8ss4cDOak.png?width=168&height=168',
        'https://framerusercontent.com/images/sFLQQ4rcLdAPPnd6pY5mhUknnCo.png?width=174&height=174',
        'https://framerusercontent.com/images/IfN8UKt4VZo7PZiH0IW9uC1yk.png?width=168&height=168'
      ]
    },
    {
      title: 'Documents',
      desc: 'Extract and process data from any document or file automatically.',
      logos: [
        'https://framerusercontent.com/images/ao9jWPJY4PkchVsBumKct0n24.svg?width=56&height=56',
        'https://framerusercontent.com/images/gAnOCskxW4cZmYUsJJdGmGy38.svg?width=60&height=60',
        'https://framerusercontent.com/images/U5vCudW3prgxCRFFOAmC6rwHobw.svg?width=60&height=60'
      ]
    }
  ];

  return (
    <section id="integrations" className="ei-section">
      {/* Localized Styles for Integrations Grid */}
      <style>{`
        .ei-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 80px;
          box-sizing: border-box;
          position: relative;
          background-color: #050508;
        }

        .ei-cards-outer {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 64px;
          width: 100%;
          overflow: hidden;
          margin-top: 32px;
        }

        .ei-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(50px, 1fr));
          gap: 20px;
          width: 100%;
        }

        .ei-cell {
          width: 100%;
          position: relative;
        }

        .ei-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          gap: 32px;
          width: 100%;
          height: 100%;
          padding-top: 24px;
          box-sizing: border-box;
        }

        .ei-card-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          gap: 32px;
          width: 100%;
          height: 100%;
          background-color: rgb(25,25,33);
          border: 1px solid rgba(227, 227, 254, 0.08);
          border-radius: 16px;
          padding: 0 39px 32px;
          box-sizing: border-box;
          overflow: visible;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease;
        }

        .ei-card-inner:hover {
          transform: translateY(-5px);
          background-color: rgb(30, 30, 40);
        }

        .ei-card-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          gap: 20px;
          width: 100%;
        }

        .ei-fan-row {
          display: flex;
          flex-direction: row;
          align-items: flex-end;
          justify-content: center;
          gap: 0;
          width: 100%;
          height: 34px;
          position: relative;
          overflow: visible;
        }

        .ei-fan-group {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 0;
          flex: 1 0 0;
          height: 59px;
          position: relative;
          overflow: visible;
        }

        .ei-logo1-anchor {
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 20px;
          height: 56px;
          position: relative;
          overflow: visible;
        }

        .ei-logo1 {
          position: absolute;
          width: 57px;
          height: 56px;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }

        .ei-logo2-wrap {
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
        }

        .ei-logo2 {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 2px solid rgba(227,227,254,0.08);
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
        }

        .ei-logo3-anchor {
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 20px;
          position: relative;
          overflow: visible;
        }

        .ei-logo3 {
          position: absolute;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }

        .ei-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          gap: 8px;
          width: 100%;
        }

        .ei-hl-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          width: 100%;
          margin-top: 8px;
        }

        @media (max-width: 1199.98px) {
          .ei-section { padding: 80px 60px; }
          .ei-grid {
            grid-template-columns: repeat(1, minmax(50px, 1fr));
          }
          .ei-hl-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 809.98px) {
          .ei-section {
            gap: 60px;
            padding: 60px 24px 52px;
          }
          .ei-cards-outer { gap: 20px; }
          .ei-grid {
            grid-template-columns: repeat(1, minmax(50px, 1fr));
          }
          .ei-hl-grid {
            grid-template-columns: repeat(1, 1fr);
          }
        }
      `}</style>

      {/* Heading Group */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: '32px', width: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: '16px', width: '100%' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '7px 12px', backgroundColor: 'rgb(25,25,33)', border: '1px solid rgba(227,227,254,0.08)', borderRadius: '8px' }}>
            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path d="M 7.5 1 L 13.5 4.9 L 13.5 9.1 L 7.5 13 L 1.5 9.1 L 1.5 4.9 Z" stroke="rgb(99,100,117)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '14px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: '160%', color: 'rgb(99, 100, 117)', margin: 0 }}>Integrations</p>
          </div>
          <h2 style={{ fontFamily: 'var(--font-lausanne)', fontSize: '48px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: '112%', color: 'rgb(204, 209, 233)', textAlign: 'center', maxWidth: '496px', margin: 0, textWrap: 'balance' }}>Our Platform Integrates</h2>
        </div>
        <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(99, 100, 117)', textAlign: 'center', maxWidth: '484px', margin: 0, textWrap: 'balance' }}>
          A unified ecosystem combining AI automation, cybersecurity services, monitoring, and expert consulting — all in one platform.
        </p>

        {/* Highlights badges */}
        <div className="ei-hl-grid">
          {highlightItems.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '20px 24px', backgroundColor: 'rgb(25,25,33)', border: '1px solid rgba(227,227,254,0.08)', borderRadius: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'linear-gradient(135deg, rgb(85,0,255), rgb(166,131,255))', flexShrink: 0 }} />
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '15px', fontWeight: 600, letterSpacing: '-0.02em', color: 'rgb(204,209,233)', margin: 0 }}>{item.title}</p>
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '13px', letterSpacing: '-0.01em', lineHeight: '150%', color: 'rgb(99,100,117)', margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cards list */}
      <div className="ei-cards-outer">
        <div className="ei-grid">
          {integrationCards.map((card, idx) => (
            <div className="ei-cell" key={idx}>
              <div className="ei-card">
                <div className="ei-card-inner">
                  <div className="ei-card-content">
                    <div className="ei-fan-row">
                      <div className="ei-fan-group">
                        <div className="ei-logo1-anchor">
                          <div className="ei-logo1">
                            <img 
                              src={card.logos[0]} 
                              alt="Logo 1" 
                              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }} 
                            />
                          </div>
                        </div>
                        <div className="ei-logo2-wrap">
                          <div className="ei-logo2">
                            <img 
                              src={card.logos[1]} 
                              alt="Logo 2" 
                              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', borderRadius: 'inherit' }} 
                            />
                          </div>
                        </div>
                        <div className="ei-logo3-anchor">
                          <div className="ei-logo3">
                            <img 
                              src={card.logos[2]} 
                              alt="Logo 3" 
                              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', borderRadius: 'inherit' }} 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ei-text">
                      <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '24px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: '130%', color: 'rgb(204, 209, 233)', textAlign: 'center', margin: 0, width: '100%', textWrap: 'balance' }}>{card.title}</p>
                      <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(99, 100, 117)', textAlign: 'center', margin: 0, width: '100%', textWrap: 'balance' }}>{card.desc}</p>
                    </div>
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

export default Integrations;
