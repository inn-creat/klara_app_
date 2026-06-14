import React from 'react';
import logo from '../assets/logok.jpeg';

const Footer = () => {
  return (
    <footer className="ef-bar-container">
      {/* Localized Styles for Footer layout */}
      <style>{`
        .ef-bar-container {
          width: 100%;
          background-color: #050508;
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow: hidden;
        }

        .ef-bar {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 96px;
          width: 100%;
          max-width: 1440px;
          padding: 80px 80px 0;
          box-sizing: border-box;
          position: relative;
          z-index: 1;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .ef-content-row {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: space-between;
          width: 100%;
          gap: 40px;
        }

        .ef-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          flex: 1 0 0;
          height: 199px;
        }

        .ef-brand-inner {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 24px;
          width: 100%;
        }

        .ef-logo-row {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: flex-start;
          gap: 6px;
          width: min-content;
        }

        .ef-nav {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: flex-end;
          gap: 48px;
          width: 69%;
          flex-shrink: 0;
        }

        .ef-nav-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          width: 180px;
          flex-shrink: 0;
        }

        .ef-social-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          width: 150px;
          flex-shrink: 0;
        }

        .ef-nav-link {
          font-family: var(--font-lausanne);
          font-size: 16px;
          letter-spacing: -0.02em;
          line-height: 150%;
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          width: 100%;
          display: block;
          transition: color 0.2s ease;
        }

        .ef-nav-link:hover {
          color: rgb(255, 255, 255);
        }

        .ef-social-link {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          width: 100%;
          opacity: 0.98;
          transition: opacity 0.2s ease;
        }

        .ef-social-link:hover {
          opacity: 1;
        }

        .ef-social-link span {
          font-family: var(--font-lausanne);
          font-size: 16px;
          letter-spacing: -0.02em;
          line-height: 150%;
          color: rgba(255, 255, 255, 0.6);
          transition: color 0.2s ease;
        }

        .ef-social-link:hover span {
          color: rgb(255, 255, 255);
        }

        @media (max-width: 1199.98px) {
          .ef-bar { padding: 80px 40px 0; }
          .ef-nav { gap: 24px; }
        }

        @media (max-width: 809.98px) {
          .ef-bar {
            flex: none;
            gap: 40px;
            padding: 60px 24px;
            height: min-content;
          }
          .ef-content-row {
            flex-direction: column;
            justify-content: center;
            gap: 32px;
          }
          .ef-brand {
            flex: none;
            width: 100%;
            height: min-content;
            justify-content: center;
          }
          .ef-brand-inner { gap: 16px; }
          .ef-logo-row {
            gap: 0;
            justify-content: space-between;
            width: 100%;
          }
          .ef-nav {
            display: grid;
            grid-template-columns: repeat(2, minmax(50px, 1fr));
            grid-template-rows: repeat(2, min-content);
            width: 100%;
            justify-content: center;
            gap: 32px 16px;
          }
          .ef-nav-col { width: 100%; }
          .ef-social-col { width: 100%; }
        }
      `}</style>

      <div className="ef-bar">
        <div className="ef-content-row">
          
          {/* Brand Info */}
          <div className="ef-brand">
            <div className="ef-brand-inner">
              <div className="ef-logo-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img 
                    src={logo} 
                    alt="Klara Logo" 
                    width="50" 
                    height="50" 
                    style={{ display: 'block', objectFit: 'contain' }} 
                  />
                  <span style={{ fontFamily: 'var(--font-lausanne)', fontWeight: 500, fontSize: '20px', letterSpacing: '-0.02em', lineHeight: 1, color: 'rgb(204, 209, 233)' }}>Klara</span>
                </div>
              </div>
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgba(255, 255, 255, 0.8)', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word', width: '100%' }}>
                We install AI-powered security inside your business.
              </p>
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '13px', letterSpacing: '-0.01em', lineHeight: '150%', color: 'rgba(255, 255, 255, 0.4)', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word', width: '100%' }}>
                A specialized agency-platform hybrid combining hands-on cybersecurity services and consulting with cutting-edge AI automation.
              </p>
            </div>
          </div>

          {/* Navigation link sets */}
          <div className="ef-nav">
            
            <div className="ef-nav-col">
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '18px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(255, 255, 255)', margin: 0, width: '100%' }}>General</p>
              <a href="#hero" className="ef-nav-link">Home</a>
              <a href="#services" className="ef-nav-link">Services</a>
              <a href="#services" className="ef-nav-link">How It Works</a>
              <a href="#contact" className="ef-nav-link">Contact</a>
            </div>

            <div className="ef-nav-col">
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '18px', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(255, 255, 255)', margin: 0, width: '100%' }}>Legal</p>
              <a href="#" className="ef-nav-link" onClick={(e) => e.preventDefault()}>Terms of Service</a>
              <a href="#" className="ef-nav-link" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            </div>

            <div className="ef-social-col">
              <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '18px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgb(255, 255, 255)', margin: 0, width: '100%' }}>Follow us on:</p>
              <a 
                href="https://www.linkedin.com/company/klara-ai" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="ef-social-link"
              >
                {/* LinkedIn SVG logo */}
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <rect width="32" height="32" rx="6" fill="white" />
                  <path fillRule="evenodd" clipRule="evenodd" d="M14.28 13.98H16.76V15.21C17.11 14.5 18.03 13.86 19.4 13.86C22.04 13.86 22.66 15.27 22.66 17.86V22.66H20V18.45C20 16.98 19.64 16.15 18.73 16.15C17.47 16.15 16.95 17.04 16.95 18.45V22.66H14.28V13.98ZM9.71 22.55H12.37V13.86H9.71V22.55ZM12.76 11.03C12.76 11.25 12.71 11.47 12.63 11.68C12.54 11.89 12.41 12.07 12.25 12.23C11.93 12.55 11.5 12.73 11.04 12.73C10.59 12.73 10.15 12.55 9.83 12.23C9.67 12.07 9.54 11.89 9.46 11.68C9.37 11.47 9.33 11.25 9.33 11.03C9.33 10.58 9.51 10.15 9.83 9.83C10.15 9.51 10.59 9.33 11.04 9.33C11.5 9.33 11.93 9.51 12.25 9.83C12.58 10.15 12.76 10.58 12.76 11.03Z" fill="#0066FF" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>

          </div>

        </div>

        <p style={{ fontFamily: 'var(--font-lausanne)', fontSize: '16px', letterSpacing: '-0.02em', lineHeight: '150%', color: 'rgba(255, 255, 255, 0.4)', margin: 0, padding: '40px 0', width: '100%', borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '40px' }}>
          Klara • Copyright © 2026
        </p>

      </div>
    </footer>
  );
};

export default Footer;
