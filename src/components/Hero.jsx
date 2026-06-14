import React, { useEffect, useState, useRef } from 'react';

const Hero = () => {
  const [animate, setAnimate] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef(null);

  const floatingCards = [
    { title: 'AI Workflows', val: 'Deployed', top: '25%', left: '15%', delay: '0s' },
    { title: 'Efficiency', val: '+240%', top: '20%', left: '75%', delay: '1s' },
    { title: 'Live Agents', val: '12+', top: '65%', left: '10%', delay: '2s' },
    { title: 'Cost Saving', val: '47%', top: '70%', left: '80%', delay: '1.5s' },
  ];

  useEffect(() => {
    // Start entry animations
    setAnimate(true);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (clientX / innerWidth - 0.5) * 2,
        y: (clientY / innerHeight - 0.5) * 2,
      });
    };

    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section 
      id="hero" 
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        height: '100svh',
        overflow: 'hidden',
        backgroundColor: '#050508',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 5
      }}
      ref={containerRef}
    >
      {/* CSS Styles Localized for Hero */}
      <style>{`
        @keyframes aurora {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes gridFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 0.15; transform: translateY(0); }
        }

        @keyframes cardFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(1deg); }
        }

        @keyframes headlineReveal {
          0% { opacity: 0; transform: translateY(30px); letter-spacing: -0.08em; }
          100% { opacity: 1; transform: translateY(0); letter-spacing: -0.05em; }
        }

        .hero-aurora-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 20% 30%, rgba(85, 0, 255, 0.15) 0%, transparent 40%),
                      radial-gradient(circle at 80% 70%, rgba(0, 200, 255, 0.1) 0%, transparent 40%),
                      radial-gradient(circle at 50% 50%, rgba(166, 131, 255, 0.05) 0%, transparent 60%);
          background-size: 200% 200%;
          animation: aurora 20s ease infinite;
          z-index: 1;
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          z-index: 1;
          mix-blend-mode: screen;
          opacity: 0.6;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(circle at center, black, transparent 80%);
          animation: gridFade 2s ease-out forwards;
          z-index: 2;
        }

        .glass-card {
          position: absolute;
          padding: 16px 20px;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
          z-index: 3;
          animation: cardFloat 6s ease-in-out infinite;
          transition: opacity 0.8s ease-out, transform 0.1s ease-out;
        }

        .hero-h1 {
          font-family: var(--font-lausanne);
          font-weight: 400;
          font-size: 64px;
          line-height: 0.87em;
          letter-spacing: -0.05em;
          text-align: center;
          color: #fff;
          margin: 0;
          max-width: 800px;
          width: 100%;
          text-wrap: balance;
          animation: headlineReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }

        @media (max-width: 1199px) and (min-width: 810px) {
          .hero-h1 { font-size: 56px; }
        }
        @media (max-width: 809px) {
          .hero-h1 { font-size: 40px; max-width: 540px; }
        }

        .hero-subtitle {
          font-family: var(--font-lausanne);
          font-weight: 300;
          font-size: 16px;
          line-height: 1.5em;
          text-align: center;
          color: rgba(255, 255, 255, 0.6);
          margin: 0;
          max-width: 600px;
          width: 100%;
          opacity: 0;
          transform: translateY(20px);
          word-break: break-word;
          transition: all 0.8s ease-out 0.3s;
        }
        .hero-subtitle.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 809px) {
          .hero-subtitle { max-width: 540px; font-size: 16px !important; }
        }

        .hero-gradient {
          background: linear-gradient(transparent 40%, rgba(5, 5, 8, 0.8) 70%, #050508 100%);
          position: relative;
          z-index: 10;
          flex: 1 0 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          width: 100%;
          padding: 0 20px;
          overflow: hidden;
        }
        @media (max-width: 809px) {
          .hero-gradient {
            background: linear-gradient(#0d0d1200 30%, #0d0d12eb 50%, #0d0d12f5 65%, #0d0d12 80%);
          }
        }

        .hero-text-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          position: relative;
          overflow: visible;
          gap: 24px;
          padding: 0 0 120px;
          width: 100%;
        }
        @media (max-width: 1199px) and (min-width: 810px) {
          .hero-text-container { gap: 20px; padding: 0 0 100px; }
        }
        @media (max-width: 809px) {
          .hero-text-container { gap: 16px; padding: 0 0 80px; }
        }

        .hero-cta-row {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          opacity: 0;
          transform: scale(0.95);
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s;
        }
        .hero-cta-row.visible {
          opacity: 1;
          transform: scale(1);
        }
        @media (max-width: 809px) {
          .hero-cta-row {
            flex-direction: column;
            padding-top: 15px;
          }
          .hero-cta-row > * {
            width: 100%;
          }
        }

        .hero-cta-primary {
          position: relative;
          overflow: visible;
          cursor: pointer;
          flex: none;
        }

        .hero-cta-primary-anchor {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 10px;
          height: 40px;
          padding: 1px 13px 0 20px;
          border-radius: 140px;
          box-shadow: inset 1.5px 1.5px 1px 0px rgba(255, 255, 255, 0.25), 0px 3px 5px 0px rgba(0, 0, 0, 0.5);
          text-decoration: none;
          overflow: hidden;
          white-space: pre;
          transition: background-color 0.2s ease;
        }
        @media (max-width: 809px) {
          .hero-cta-primary-anchor { width: 100%; justify-content: center; }
        }

        .hero-cta-secondary {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 10px;
          height: 40px;
          padding: 0 13px 0 20px;
          border-radius: 40px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background-color: rgba(28, 28, 38, 0.4);
          box-shadow: inset 1.5px 1.5px 1px 0px rgba(255, 255, 255, 0.15), 0px 3px 5px 0px rgba(0, 0, 0, 0.3);
          text-decoration: none;
          white-space: pre;
          cursor: pointer;
          overflow: hidden;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }
        .hero-cta-secondary:hover {
          background-color: rgba(28, 28, 38, 0.7);
          border-color: rgba(255, 255, 255, 0.2);
        }
        @media (max-width: 809px) {
          .hero-cta-secondary { width: 100%; justify-content: center; }
        }

        .hero-cta-primary-anchor:hover .hero-arrow-icon {
          padding-left: 5px;
        }
        .hero-arrow-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 14px;
          height: 14px;
          transition: padding 0.15s ease;
        }
      `}</style>

      {/* Dynamic Background Layers */}
      <div className="hero-aurora-bg" style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` }} />
      <div className="hero-grid" />
      
      {/* Floating Orbs */}
      <div className="hero-orb" style={{ width: '400px', height: '400px', background: 'rgba(85, 0, 255, 0.4)', top: '10%', left: '20%', animation: 'orbFloat 15s ease-in-out infinite' }} />
      <div className="hero-orb" style={{ width: '500px', height: '500px', background: 'rgba(0, 200, 255, 0.3)', bottom: '10%', right: '10%', animation: 'orbFloat 20s ease-in-out infinite reverse' }} />
      <div className="hero-orb" style={{ width: '300px', height: '300px', background: 'rgba(166, 131, 255, 0.3)', top: '40%', left: '60%', animation: 'orbFloat 12s ease-in-out infinite 2s' }} />

      {/* Floating Metrics Cards */}
      {floatingCards.map((card, i) => (
        <div 
          key={i}
          className="glass-card hidden md:block"
          style={{
            top: card.top,
            left: card.left,
            animationDelay: card.delay,
            opacity: animate ? 1 : 0,
            transform: `translate(${mousePos.x * (20 + i * 10)}px, ${mousePos.y * (20 + i * 10)}px) translateY(${scrollY * -0.2}px)`
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>{card.title}</span>
            <span style={{ fontSize: '18px', color: '#fff', fontWeight: 500, fontFamily: 'var(--font-lausanne)' }}>{card.val}</span>
          </div>
        </div>
      ))}

      {/* Content Container */}
      <div 
        className="hero-gradient"
        style={{ transform: `translateY(${scrollY * 0.4}px)`, opacity: 1 - scrollY / 700 }}
      >
        <div className="hero-text-container" style={{ transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)` }}>
          <h1 
            className="hero-h1"
          >
            kAYA VERTICAL AGENCY 
          </h1>
          
          <p 
            className={`hero-subtitle ${animate ? 'visible' : ''}`}
          >
            We engineer and deploy custom, vertical-specific AI agent workflows that automate lead acquisition, streamline client onboarding, and handle back-office operations.
          </p>

          <div 
            className={`hero-cta-row ${animate ? 'visible' : ''}`}
          >
            {/* Primary Glow CTA Button */}
            <div className="hero-cta-primary">
              <div className="glow-btn-bg a" style={{ zIndex: 0 }} />
              <div className="glow-btn-bg b" style={{ zIndex: 1 }} />
              <div className="glow-btn-bg c" style={{ zIndex: 1 }} />
              
              <a 
                href="#contact" 
                className="hero-cta-primary-anchor" 
                tabIndex={0} 
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.85)' }}
              >
                <span 
                  style={{
                    fontFamily: 'var(--font-lausanne)',
                    fontSize: '15px',
                    fontWeight: 500,
                    lineHeight: '1em',
                    color: 'rgb(255, 255, 255)',
                    whiteSpace: 'pre',
                    flex: 'none'
                  }}
                >
                  Book a Consultation
                </span>
                <div className="hero-arrow-icon">
                  <div 
                    style={{
                      width: '14px',
                      height: '14px',
                      flexShrink: 0,
                      imageRendering: 'pixelated',
                      backgroundSize: '100% 100%',
                      backgroundRepeat: 'no-repeat',
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M 6.625 6.25 L 10.375 6.25 C 10.72 6.25 11 6.586 11 7 C 11 7.414 10.72 7.75 10.375 7.75 L 1.625 7.75 C 1.28 7.75 1 7.414 1 7 C 1 6.586 1.28 6.25 1.625 6.25 L 5.375 6.25 Z' fill='rgb(255,255,255)'/%3E%3Cpath d='M 7 12 L 12 7 L 7 2' fill='transparent' stroke-width='1.5' stroke='rgb(255,255,255)' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`
                    }} 
                    aria-hidden="true"
                  />
                </div>
              </a>
            </div>

            {/* Secondary Glass CTA Button */}
            <a 
              href="#contact" 
              className="hero-cta-secondary" 
              tabIndex={0}
            >
              <span 
                style={{
                  fontFamily: 'var(--font-lausanne)',
                  fontSize: '15px',
                  lineHeight: '1em',
                  color: 'rgb(255, 255, 255)',
                  whiteSpace: 'pre',
                  flex: 'none',
                  userSelect: 'none'
                }}
              >
                Watch Demo
              </span>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div 
                  style={{
                    width: '14px',
                    height: '14px',
                    flexShrink: 0,
                    imageRendering: 'pixelated',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M 2.292 2.184 C 2.292 1.028 3.544 0.306 4.544 0.885 L 12.864 5.702 C 13.862 6.28 13.862 7.72 12.864 8.298 L 4.544 13.115 C 3.544 13.694 2.292 12.972 2.292 11.816 Z' fill='rgb(255,255,255)'/%3E%3C/svg%3E")`
                  }} 
                  aria-hidden="true"
                />
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
