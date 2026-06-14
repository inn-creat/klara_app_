import React, { useEffect, useRef, useState } from 'react';

const ThreatSimulator = () => {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      // Normalize to -1 to 1 range
      setMousePos({
        x: (clientX / innerWidth - 0.5) * 2,
        y: (clientY / innerHeight - 0.5) * 2,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let phase = 0;

    // Set canvas resolution for high DPI displays
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Wave drawing function
    const draw = () => {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, width, height);

      // Draw three overlapping sine waves with different frequencies/amplitudes
      const waves = [
        { amplitude: 22, frequency: 0.012, speed: 0.08, opacity: 0.8, color: 'rgb(30, 212, 100)' },
        { amplitude: 14, frequency: 0.024, speed: -0.06, opacity: 0.4, color: 'rgba(30, 212, 100, 0.5)' },
        { amplitude: 8, frequency: 0.008, speed: 0.12, opacity: 0.2, color: 'rgba(166, 131, 255, 0.4)' }
      ];

      waves.forEach((w) => {
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1.75;
        ctx.globalAlpha = w.opacity;

        for (let x = 0; x < width; x++) {
          // Calculate y value based on sine wave
          const y = height / 2 + Math.sin(x * w.frequency + phase * w.speed) * w.amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      });

      phase += 0.5;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section 
      id="platform"
      style={{
        backgroundColor: '#050508',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 0'
      }}
    >
      {/* CSS Styles for Tilted Panels */}
      <style>{`
        @keyframes simulatorAurora {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes orbFloatAlt {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-40px, 60px) scale(1.05); }
        }

        .simulator-aurora-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 80% 20%, rgba(0, 200, 255, 0.08) 0%, transparent 40%),
                      radial-gradient(circle at 20% 80%, rgba(166, 131, 255, 0.1) 0%, transparent 40%);
          background-size: 200% 200%;
          animation: simulatorAurora 25s ease infinite;
          z-index: 1;
          pointer-events: none;
        }

        .simulator-grid {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(circle at center, black, transparent 90%);
          z-index: 2;
          pointer-events: none;
        }

        .simulator-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          z-index: 1;
          mix-blend-mode: screen;
          opacity: 0.4;
          pointer-events: none;
        }

        .premium-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .is-visible .premium-reveal {
          opacity: 1;
          transform: translateY(0);
        }

        .deliver-wxhrqv {
          padding: 0;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 10;
        }

        .deliver-x2d5ig {
          display: flex;
          flex-direction: row;
          align-items: flex-end;
          gap: 0;
          width: 100%;
          max-width: 1180px;
          position: relative;
          overflow: visible;
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          border: 1px solid rgba(227, 227, 254, 0.08);
        }

        .deliver-vq0wy {
          display: flex;
          flex-direction: column;
          flex: 1 0 0;
          align-self: stretch;
          align-items: stretch;
          gap: 0;
          width: 1px;
          height: auto;
          padding: 0;
          position: relative;
          overflow: visible;
        }

        .deliver-mw7gnr {
          display: flex;
          flex-direction: column;
          flex: 1 0 0;
          place-content: flex-end;
          align-items: flex-end;
          gap: 5px;
          width: 100%;
          height: 1px;
          padding: 50px;
        }

        .deliver-rightpanel {
          flex: 0.7 0 0;
          border-left: 1px solid rgba(255,255,255,0.1);
          height: 720px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(to bottom, rgba(255,255,255,0.01), transparent);
        }

        .deliver-rp-heading {
          position: absolute;
          top: 50px;
          left: 50px;
          width: 374px;
          z-index: 4;
        }

        .deliver-inbox3d {
          position: absolute;
          bottom: -462px;
          left: -202px;
          right: -605px;
          height: 860px;
          transform: perspective(5000px) scale(1.1) rotate(339deg) rotateX(24deg) rotateY(30deg);
          transform-origin: 0% 0% 0;
          transform-style: preserve-3d;
          backface-visibility: hidden;
          z-index: 1;
        }

        @media (max-width: 1199.98px) and (min-width: 810px) {
          .deliver-wxhrqv  { max-width: 800px; padding: 80px 20px 0; }
          .deliver-x2d5ig  { flex-direction: column; }
          .deliver-vq0wy   { align-self: unset; flex: none; width: 100%; height: min-content; overflow: visible; }
          .deliver-mw7gnr  { flex: none; align-content: flex-start; align-items: flex-start; height: 100px; padding: 0 0 50px; }
          .deliver-rightpanel {
            flex: none;
            order: 1;
            width: 100%;
            border-left: none;
            border-top: 1px solid rgba(255,255,255,0.1);
            height: 714px;
          }
          .deliver-rp-heading {
            top: 50px;
            left: 20px;
            width: calc(100% - 40px);
          }
          .deliver-inbox3d {
            bottom: -392px;
            left: -192px;
            right: -614px;
          }
        }

        @media (max-width: 809.98px) {
          .deliver-wxhrqv  { padding: 80px 20px 0; }
          .deliver-x2d5ig  { flex-direction: column; }
          .deliver-vq0wy   { align-self: unset; flex: none; width: 100%; height: min-content; overflow: visible; }
          .deliver-mw7gnr  { flex: none; align-content: flex-start; align-items: flex-start; height: 100px; padding: 0 0 50px; }
          .deliver-rightpanel {
            flex: none;
            order: 1;
            width: 100%;
            border-left: none;
            border-top: 1px solid rgba(255,255,255,0.1);
            height: 580px;
          }
          .deliver-rp-heading {
            position: relative;
            top: auto;
            left: auto;
            width: 100%;
            padding: 30px 20px 0;
            z-index: 4;
          }
          .deliver-inbox3d {
            bottom: -520px;
            left: -180px;
            right: -460px;
            transform: perspective(5000px) scale(0.9) rotate(339deg) rotateX(24deg) rotateY(30deg);
          }
        }
      `}</style>

      {/* Dynamic Background Layers */}
      <div className="simulator-aurora-bg" style={{ transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)` }} />
      <div className="simulator-grid" />
      <div className="simulator-orb" style={{ width: '450px', height: '450px', background: 'rgba(85, 0, 255, 0.2)', top: '20%', left: '10%', animation: 'orbFloatAlt 18s ease-in-out infinite' }} />
      <div className="simulator-orb" style={{ width: '350px', height: '350px', background: 'rgba(0, 200, 255, 0.15)', bottom: '20%', right: '5%', animation: 'orbFloatAlt 22s ease-in-out infinite reverse' }} />

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 20px', position: 'relative', zIndex: 5 }}>
        <div style={{ width: '100%', maxWidth: '1180px', display: 'flex', flexDirection: 'column' }}>
          
          <div className="deliver-wxhrqv">
            <div className="deliver-x2d5ig" style={{ transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)` }}>
              
              {/* Left Panel: Active Call Waveform Graphic */}
              <div className="deliver-vq0wy">
                <div className="deliver-mw7gnr">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '15px' }}>
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '30px' }}>
                      <svg viewBox="0 0 16 16" width="16" height="16" style={{ display: 'block' }}>
                        <path d="M 12 0 L 16 0 L 16 4 L 12 4 Z M 2 12.558 L 2 0 L 0 0 L 0 14.578 Z M 3.402 14 L 1.402 16 L 16 16 L 16 14 Z M 6 8.578 L 6 0 L 4 0 L 4 10.578 Z M 7.402 10 L 5.395 12 L 16 12 L 16 10 Z M 9.993 4.599 L 9.993 0 L 7.993 0 L 7.993 6.578 Z M 11.402 6 L 9.409 8 L 16 8 L 16 6 Z" fill="rgb(0,189,138)" />
                      </svg>
                    </div>
                  <p className="premium-reveal" style={{ fontFamily: 'var(--font-lausanne)', fontSize: '13px', lineHeight: '1.4em', color: 'rgb(204,209,233)', margin: 0, transitionDelay: '0.1s' }}>
                    47% of business tasks will be automated. <a href="#roi-calculator" style={{ fontFamily: 'var(--font-lausanne)', fontWeight: 500, color: 'rgb(144,149,164)', textDecoration: 'none' }}>Calculate yours</a>
                    </p>
                  </div>
                </div>

                {/* Simulated Call View */}
                <div style={{ position: 'relative', width: '100%', height: '480px', borderTop: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                  <div className="anim-heading" style={{ position: 'absolute', top: '50px', left: '50px', width: '520px', zIndex: 1, maxWidth: 'calc(100% - 100px)' }}>
                    <h4 className="premium-reveal" style={{ fontFamily: 'var(--font-lausanne)', fontSize: '26px', fontWeight: 400, lineHeight: '1.2em', letterSpacing: '-0.02em', color: 'rgba(204,209,233,0.6)', margin: 0, transitionDelay: '0.2s' }}>
                       See the Platform  <span style={{ color: 'rgb(204, 209, 233)' }}>in</span> Action
                    </h4>
                  </div>

                  <div style={{ position: 'absolute', top: '172px', left: 0, right: 0, height: '400px', background: 'linear-gradient(#0d0d12cc 0%, #0d0d12 14.9124%, rgb(13,13,18) 100%)', boxShadow: 'inset 1px 1px 1px rgba(255,255,255,0.14), 0 -6px 10px rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'row', overflow: 'hidden' }}>
                    <div style={{ width: '30px', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ flex: 1, width: '1px', backgroundColor: 'rgba(227,227,254,0.06)' }} />
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
                      <div style={{ height: '61px', flexShrink: 0, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px', padding: '0 20px' }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'rgb(166,131,255)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '0.5px solid rgba(0,0,0,0.05)' }}>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: 500, lineHeight: 1, color: 'rgb(13,13,18)' }}>J</span>
                          </div>
                          <span style={{ fontFamily: 'var(--font-inter)', fontSize: '19px', fontWeight: 500, lineHeight: 1, color: 'rgb(204,209,233)' }}>Sarah Mitchell</span>
                        </div>
                        <div style={{ borderRadius: '8px', padding: '0 10px', height: '31px', display: 'flex', alignItems: 'center', border: '1px solid rgba(0,0,0,0.03)', boxShadow: 'inset 1px 1px 1px rgba(255,255,255,0.2), 0 2px 3px rgba(0,0,0,0.85)', cursor: 'pointer' }}>
                          <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: 500, color: 'rgb(204,209,233)', lineHeight: 1 }}>Close</span>
                        </div>
                      </div>

                      <div style={{ padding: '0 5px' }}>
                        <div style={{ height: '1px', backgroundColor: 'rgba(227,227,254,0.06)' }} />
                      </div>

                      <div style={{ padding: '28px 20px 0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '34px', position: 'relative' }}>
                          
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                              <svg viewBox="0 0 15 15" width="15" height="15" style={{ flexShrink: 0, display: 'block' }}>
                                <path d="M 4.237 6.178 C 4.754 7.094 5.35 7.974 6.124 8.775 C 6.9 9.582 7.865 10.316 9.115 10.943 C 9.195 10.984 9.29 10.989 9.374 10.956 C 9.493 10.911 9.614 10.815 9.733 10.698 C 9.851 10.573 9.961 10.441 10.062 10.303 C 10.542 9.683 11.136 8.911 11.977 9.298 C 11.995 9.306 12.01 9.316 12.028 9.324 L 14.83 10.906 C 14.839 10.91 14.849 10.919 14.857 10.924 C 15.226 11.174 15.379 11.559 15.382 11.995 C 15.382 12.439 15.216 12.939 14.972 13.36 C 14.649 13.917 14.173 14.285 13.625 14.529 C 13.102 14.765 12.521 14.892 11.964 14.973 C 11.112 15.095 10.243 15.024 9.425 14.765 C 8.604 14.516 7.776 14.103 6.873 13.556 L 6.806 13.514 C 6.392 13.259 5.943 12.987 5.504 12.666 C 3.896 11.474 2.257 9.751 1.189 7.856 C 0.294 6.265 -0.194 4.547 0.073 2.91 C 0.22 2.013 0.613 1.197 1.296 0.658 C 1.892 0.185 2.694 -0.073 3.733 0.018 C 3.852 0.027 3.958 0.094 4.015 0.195 L 5.812 3.178 C 6.075 3.513 6.107 3.844 5.963 4.176 C 5.844 4.449 5.604 4.699 5.276 4.933 C 5.169 5.021 5.058 5.104 4.943 5.183 C 4.541 5.469 4.084 5.8 4.24 6.189 Z" fill="rgb(30,212,100)" />
                              </svg>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', lineHeight: '1.5em', color: 'rgb(204,209,233)' }}>+1 561-555-7689</span>
                            </div>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', lineHeight: '1.5em', color: 'rgb(99,100,117)', textAlign: 'right' }}>Today at 00:57</span>
                          </div>

                          {/* Render Live Waveform Canvas */}
                          <div style={{ position: 'absolute', top: '53%', left: '50%', transform: 'translate(-50%,-50%)', width: '100%', zIndex: 2, display: 'flex', alignItems: 'center' }}>
                            <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '130px', boxSizing: 'border-box' }} />
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', lineHeight: '1.5em', color: 'rgb(99,100,117)' }}>00:57</span>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', lineHeight: '1.5em', color: 'rgb(6,213,96)' }}>Active</span>
                          </div>

                        </div>

                        {/* Interacting typing message */}
                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '450px', padding: '0 30px 0 0' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '5px', flex: 1 }}>
                            <div style={{ backgroundColor: '#1c1c26', borderRadius: '16px', padding: '7px 16px', display: 'flex', alignItems: 'center', gap: '6px', position: 'relative', flexShrink: 0 }}>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', lineHeight: '1.5em', color: 'rgb(204,209,233)' }}>Interacting</span>
                              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 0 }}>
                                  <span className="sc-dot">.</span>
                                  <span className="sc-dot">.</span>
                                  <span className="sc-dot">.</span>
                                </span>
                              </span>
                              <svg viewBox="0 0 14 16" width="14" height="16" style={{ position: 'absolute', bottom: '-3px', left: '-5px', pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
                                <path d="M 14 0 C 14 0 5 6 0 16 L 14 16 Z" fill="#1c1c26" />
                              </svg>
                            </div>
                            
                            <div style={{ backgroundColor: 'rgb(28,28,38)', borderRadius: '16px', width: '22px', height: '21px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <svg viewBox="0 0 8 8" width="8" height="8" style={{ display: 'block' }}>
                                <path d="M 7 1 L 1 7" fill="transparent" stroke="rgb(144,149,164)" strokeWidth="1.5" strokeLinecap="round" strokeMiterlimit="10" />
                                <path d="M 1.75 0 L 7.25 0 C 7.664 0 8 0.336 8 0.75 L 8 6.25 C 8 6.664 7.664 7 7.25 7 C 6.836 7 6.5 6.664 6.5 6.25 L 6.5 1.5 L 1.75 1.5 C 1.336 1.5 1 1.164 1 0.75 C 1 0.336 1.336 0 1.75 0 Z" fill="rgb(144,149,164)" />
                              </svg>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div style={{ width: '30px', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ flex: 1, width: '1px', backgroundColor: 'rgba(227,227,254,0.06)' }} />
                    </div>

                    <div style={{ position: 'absolute', top: 0, left: '-1px', bottom: 0, width: '30px', background: 'linear-gradient(90deg,rgba(13,13,18,0.6),transparent)', pointerEvents: 'none' }} />
                    <div style={{ position: 'absolute', bottom: 0, right: 0, width: '30px', height: '90%', background: 'linear-gradient(270deg,rgba(13,13,18,0.6),transparent)', pointerEvents: 'none' }} />
                  </div>

                  <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '8%', background: 'linear-gradient(90deg,rgba(12,12,17,0.7),transparent)', pointerEvents: 'none', zIndex: 2 }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '15%', background: 'linear-gradient(transparent,rgb(13,13,17))', pointerEvents: 'none', zIndex: 2 }} />
                  <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '8%', background: 'linear-gradient(270deg,rgba(12,12,17,0.7),transparent)', pointerEvents: 'none', zIndex: 2 }} />
                </div>
              </div>

              {/* Right Panel: Tilted 3D Inbox Card UI */}
              <div className="deliver-rightpanel">
                <div className="deliver-rp-heading">
                  <h3 className="premium-reveal" style={{ fontFamily: 'var(--font-lausanne)', fontSize: '40px', fontWeight: 400, lineHeight: '1.1em', letterSpacing: '-0.05em', color: 'rgba(204,209,233,0.6)', margin: 0, transitionDelay: '0.3s' }}>
                    AI Automation <span style={{ color: 'rgb(204, 209, 233)' }}>Monitoring 24/7</span>—on demand, for your vertical agency
                  </h3>
                </div>

                <div className="deliver-inbox3d">
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(180deg, rgba(13,13,18,0.85) 0%, rgba(13,13,18,1) 14.9%, rgb(13,13,18) 100%)', borderRadius: '14px', boxShadow: '0 10px 40px rgba(0,0,0,0.9), inset 1px 1px 1px rgba(255,255,255,0.14)', display: 'flex', flexDirection: 'row', overflow: 'hidden' }}>
                    
                    {/* Left Sidebar Mock */}
                    <div style={{ width: '180px', flexShrink: 0, background: 'linear-gradient(180deg, rgba(10,10,15,0.5) 0%, rgba(10,10,15,1) 16.7%, rgb(10,10,15) 100%)', borderRight: '1px solid rgba(227,227,254,0.06)', borderRadius: '14px 0 0 14px', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ height: '56px', flexShrink: 0, opacity: 0.5, borderBottom: '1px solid rgba(227,227,254,0.06)' }} />
                      <div style={{ padding: '0 5px' }}>
                        <div style={{ height: '1px', backgroundColor: 'rgba(227,227,254,0.06)' }} />
                      </div>
                      <div style={{ flex: 1, opacity: 0.3, padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ height: '12px', width: '70%', backgroundColor: 'rgba(204,209,233,0.3)', borderRadius: '4px' }} />
                        <div style={{ height: '12px', width: '50%', backgroundColor: 'rgba(204,209,233,0.3)', borderRadius: '4px' }} />
                      </div>
                    </div>

                    {/* Inbox Middle List */}
                    <div style={{ width: '300px', flexShrink: 0, borderLeft: '1px solid rgba(227,227,254,0.06)', borderRight: '1px solid rgba(227,227,254,0.06)', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ height: '56px', flexShrink: 0, display: 'flex', alignItems: 'center', padding: '0 20px', borderBottom: '1px solid rgba(227,227,254,0.06)' }}>
                        <span style={{ fontFamily: 'var(--font-inter)', fontSize: '17px', fontWeight: 500, lineHeight: 1, color: 'rgb(204,209,233)' }}>Inbox</span>
                      </div>
                      <div style={{ padding: '0 5px' }}>
                        <div style={{ height: '1px', backgroundColor: 'rgba(227,227,254,0.06)' }} />
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid rgba(227,227,254,0.06)', flexShrink: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '0 10px', height: '28px' }}>
                          <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', fontWeight: 500, color: 'rgb(144,149,164)' }}>16 Todo</span>
                        </div>
                      </div>

                      {/* Inbox Row items */}
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1px', padding: '0 5px', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                          
                          <div className="anim-active-row" style={{ backgroundColor: 'rgb(25,25,33)', borderRadius: '10px', display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '15px', padding: '15px', flexShrink: 0, width: '100%' }}>
                            <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'rgb(166,131,255)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fontWeight: 600, lineHeight: 1, color: 'rgb(13,13,18)' }}>J</span>
                            </div>
                            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', fontWeight: 500, lineHeight: '16px', color: 'rgb(204,209,233)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Sarah Mitchell</span>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', lineHeight: '1.3em', color: 'rgb(144,149,164)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Requesting full workflow automation...</span>
                            </div>
                          </div>

                          <div className="anim-row-0" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '15px', padding: '10px 15px', borderTop: '1px solid rgba(227,227,254,0.06)' }}>
                            <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'rgb(244,107,244)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fontWeight: 600, color: 'rgb(13,13,18)' }}>R</span>
                            </div>
                            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', fontWeight: 500, color: 'rgb(204,209,233)' }}>Ryan Okafor</span>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', color: 'rgb(99,100,117)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Wants to schedule demo...</span>
                            </div>
                          </div>

                          <div className="anim-row-1" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '15px', padding: '10px 15px', borderTop: '1px solid rgba(227,227,254,0.06)' }}>
                            <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'rgb(255,106,80)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', color: 'rgb(13,13,18)' }}>C</span>
                            </div>
                            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', fontWeight: 500, color: 'rgb(204,209,233)' }}>Carlos Vega</span>
                              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', color: 'rgb(99,100,117)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Automating CRM integration...</span>
                            </div>
                          </div>

                        </div>
                      </div>
                    </div>

                    {/* Email Details View */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', opacity: 0.9 }}>
                      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: '61px', flexShrink: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <span style={{ fontFamily: 'var(--font-inter)', fontSize: '17px', fontWeight: 500, color: 'rgb(204,209,233)' }}>Sarah Mitchell</span>
                        </div>
                      </div>
                      <div style={{ padding: '0 5px' }}>
                        <div style={{ height: '1px', backgroundColor: 'rgba(227,227,254,0.06)' }} />
                      </div>
                      
                      <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '11px', color: 'rgb(204,209,233)' }}>Sarah Mitchell</span>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '11px', color: 'rgb(99,100,117)' }}>&lt;sarah@techcorp.io&gt;</span>
                          </div>
                          <span style={{ fontFamily: 'var(--font-inter)', fontSize: '11px', color: 'rgb(99,100,117)' }}>Today at 09:30</span>
                        </div>
                        
                        <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', fontWeight: 600, color: 'rgb(204,209,233)' }}>AI Workflow Automation Request</span>
                        
                        <div>
                          <p style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', lineHeight: '1.5em', color: 'rgba(204,209,233,0.8)', margin: 0 }}>
                            Hi, we're looking to automate our sales pipeline and onboarding process. Could your team put together a custom AI proposal for us? Thanks!
                          </p>
                          <p style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', lineHeight: '1.5em', color: 'rgba(204,209,233,0.8)', margin: '8px 0 0' }}>— Sarah</p>
                        </div>

                        {/* Attachment Card */}
                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', border: '1.5px solid rgba(227,227,254,0.06)', borderRadius: '10px', padding: '10px', background: 'rgba(255,255,255,0.01)', cursor: 'pointer' }}>
                          <div style={{ padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg viewBox="0 0 44 44" width="22" height="22" style={{ display: 'block' }}>
                              <path d="M 9 4 L 29 4 L 37 12 L 37 40 C 37 41.1 36.1 42 35 42 L 9 42 C 7.9 42 7 41.1 7 40 L 7 6 C 7 4.9 7.9 4 9 4 Z" fill="none" stroke="rgb(204,209,233)" strokeWidth="2" strokeLinejoin="round" opacity="0.8" />
                              <path d="M 29 4 L 29 12 L 37 12" fill="none" stroke="rgb(204,209,233)" strokeWidth="2" strokeLinejoin="round" opacity="0.8" />
                              <line x1="13" y1="20" x2="31" y2="20" stroke="rgb(204,209,233)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
                              <line x1="13" y1="26" x2="31" y2="26" stroke="rgb(204,209,233)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
                              <line x1="13" y1="32" x2="23" y2="32" stroke="rgb(204,209,233)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
                            </svg>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', lineHeight: 1, color: 'rgb(204,209,233)' }}>Current Workflows Q2...</span>
                            <span style={{ fontFamily: 'var(--font-inter)', fontSize: '9px', lineHeight: 1, color: 'rgb(144,149,164)' }}>318.6KB</span>
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ThreatSimulator;
