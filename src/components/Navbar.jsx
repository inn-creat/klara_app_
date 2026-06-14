import React, { useState, useEffect } from 'react';
import logo from '../assets/logok.jpeg';
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Platform', href: '#platform' },
    { label: 'Compliance', href: '#compliance' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <div 
        className="hidden md:block w-full" 
        style={{
          position: 'fixed',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          backgroundColor: scrolled ? 'rgba(13, 13, 18, 0.75)' : 'rgba(13, 13, 18, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'background-color 0.3s ease, border-color 0.3s ease',
          borderBottom: '1px solid rgba(227, 227, 254, 0.08)'
        }}
      >
        <nav 
          style={{
            width: '1200px',
            maxWidth: '100%',
            height: '60px',
            padding: '0 20px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative'
          }}
        >
          <div 
            style={{
              display: 'flex',
              flexDirection: 'row',
              flex: '1 0 0',
              justifyContent: 'space-between',
              alignItems: 'center',
              maxWidth: '1080px',
              height: 'min-content'
            }}
          >
            {/* Logo */}
            <a 
              href="#hero" 
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '15px',
                height: '100%',
                textDecoration: 'none',
                opacity: 1,
                transform: 'scale(1)',
                transition: 'opacity 0.2s ease, transform 0.1s ease',
                willChange: 'transform'
              }}
            >
              <img 
                src={logo} 
                alt="Klara" 
                width="50" 
                height="50" 
                style={{ flex: 'none', width: '50px', height: '50px', objectFit: 'contain' }}
              />
              {/* <span 
                // style={{
                //   fontFamily: 'var(--font-lausanne)',
                //   fontWeight: 500,
                //   fontSize: '18px',
                //   letterSpacing: '-0.02em',
                //   lineHeight: 1,
                //   color: 'rgb(204, 209, 233)',
                //   userSelect: 'none'
                // }}
                
              >
                Klara
              </span> */}
              
            </a>

            {/* Nav links */}
            {navLinks.map((link, idx) => (
              <a 
                key={idx}
                href={link.href} 
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  alignSelf: 'stretch',
                  padding: 0,
                  fontFamily: 'var(--font-lausanne)',
                  fontWeight: 400,
                  fontSize: '15px',
                  lineHeight: '2em',
                  color: 'rgb(99, 100, 117)',
                  textDecoration: 'none',
                  whiteSpace: 'pre',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  transition: 'color 0.2s ease',
                  flexShrink: 0,
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.color = 'rgb(204, 209, 233)'}
                onMouseLeave={(e) => e.target.style.color = 'rgb(99, 100, 117)'}
              >
                {link.label}
              </a>
            ))}

            {/* Get Protected button */}
            <a 
              href="#contact" 
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-end',
                alignSelf: 'stretch',
                gap: '10px',
                textDecoration: 'none',
                flexShrink: 0,
                opacity: 1,
                transform: 'scale(1)',
                transition: 'opacity 0.2s ease, transform 0.1s ease',
                willChange: 'transform'
              }}
              onMouseEnter={(e) => {
                const arrow = e.currentTarget.querySelector('.nav-arrow');
                if (arrow) arrow.style.transform = 'translateX(3px)';
              }}
              onMouseLeave={(e) => {
                const arrow = e.currentTarget.querySelector('.nav-arrow');
                if (arrow) arrow.style.transform = 'translateX(0px)';
              }}
            >
              <span 
                style={{
                  fontFamily: 'var(--font-lausanne)',
                  fontWeight: 500,
                  fontSize: '15px',
                  lineHeight: '2em',
                  color: 'rgb(204, 209, 233)',
                  whiteSpace: 'pre',
                  userSelect: 'none',
                  WebkitUserSelect: 'none'
                }}
              >
                Get Protected
              </span>
              <div 
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '40px',
                  backgroundColor: 'rgb(204, 209, 233)',
                  flexShrink: 0,
                  position: 'relative',
                  overflow: 'visible'
                }}
              >
                <svg 
                  className="nav-arrow"
                  width="14" 
                  height="14" 
                  viewBox="0 0 14 14" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg" 
                  style={{
                    position: 'absolute',
                    top: 'calc(50% - 7px)',
                    left: 'calc(50% - 7px)',
                    imageRendering: 'pixelated',
                    transform: 'translateX(0px)',
                    transition: 'transform 0.2s ease'
                  }} 
                  aria-hidden="true"
                >
                  <path d="M 6.625 6.25 L 10.375 6.25 C 10.72 6.25 11 6.586 11 7 C 11 7.414 10.72 7.75 10.375 7.75 L 1.625 7.75 C 1.28 7.75 1 7.414 1 7 C 1 6.586 1.28 6.25 1.625 6.25 L 5.375 6.25 Z" fill="rgb(13, 13, 18)" />
                  <path d="M 7 12 L 12 7 L 7 2" fill="transparent" stroke="rgb(13, 13, 18)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </a>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <nav 
        className="md:hidden w-full" 
        style={{
          position: 'fixed',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          backgroundColor: 'rgb(13, 13, 18)',
          width: '100%',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(227, 227, 254, 0.08)'
        }}
      >
        <div 
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '64px',
            padding: '0 10px 0 20px'
          }}
        >
          <a 
            href="#hero" 
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: '15px',
              textDecoration: 'none',
              overflow: 'visible'
            }}
          >
            <img 
              src={logo} 
              alt="Klara" 
              width="80" 
              height="80" 
              style={{ flex: 'none', width: '80px', height: '80px', objectFit: 'contain' }}
            />
            <span 
              style={{
                fontFamily: 'var(--font-lausanne)',
                fontWeight: 500,
                fontSize: '17px',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: 'rgb(204, 209, 233)',
                userSelect: 'none'
              }}
            >
              Klara
            </span>
          </a>
          
          <button 
            onClick={toggleMobileMenu}
            aria-label="Toggle menu" 
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              position: 'relative',
              overflow: 'hidden',
              flexShrink: 0
            }}
          >
            <div 
              style={{
                width: '20px',
                height: '2px',
                backgroundColor: 'rgb(204, 209, 233)',
                borderRadius: '10px',
                position: 'absolute',
                top: mobileMenuOpen ? 'calc(50% - 1px)' : 'calc(37.5% - 1px)',
                left: 'calc(50% - 10px)',
                transform: mobileMenuOpen ? 'rotate(45deg)' : 'none',
                transition: 'top 0.2s ease, transform 0.2s ease'
              }}
            />
            <div 
              style={{
                width: '20px',
                height: '2px',
                backgroundColor: 'rgb(204, 209, 233)',
                borderRadius: '10px',
                position: 'absolute',
                top: mobileMenuOpen ? 'calc(50% - 1px)' : 'calc(62.5% - 1px)',
                left: 'calc(50% - 10px)',
                transform: mobileMenuOpen ? 'rotate(-45deg)' : 'none',
                transition: 'top 0.2s ease, transform 0.2s ease'
              }}
            />
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        <div 
          style={{
            height: mobileMenuOpen ? '336px' : '0px',
            overflow: 'hidden',
            transition: 'height 0.3s ease-in-out',
            backgroundColor: 'rgb(13, 13, 18)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {navLinks.map((link, idx) => (
              <a 
                key={idx}
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  fontFamily: 'var(--font-lausanne)',
                  fontWeight: 400,
                  fontSize: '15px',
                  lineHeight: '2em',
                  color: 'rgb(99, 100, 117)',
                  textDecoration: 'none',
                  padding: '0 20px',
                  height: '56px',
                  borderBottom: '1px solid rgba(227, 227, 254, 0.08)',
                  transition: 'color 0.2s ease',
                  cursor: 'pointer'
                }}
              >
                {link.label}
              </a>
            ))}
            
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '10px',
                fontFamily: 'var(--font-lausanne)',
                fontWeight: 500,
                fontSize: '15px',
                lineHeight: '2em',
                color: 'rgb(204, 209, 233)',
                textDecoration: 'none',
                padding: '0 20px',
                height: '56px'
              }}
            >
              Get Protected
              <div 
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '40px',
                  backgroundColor: 'rgb(204, 209, 233)',
                  flexShrink: 0,
                  position: 'relative'
                }}
              >
                <svg 
                  width="14" 
                  height="14" 
                  viewBox="0 0 14 14" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg" 
                  style={{
                    position: 'absolute',
                    top: 'calc(50% - 7px)',
                    left: 'calc(50% - 7px)',
                    imageRendering: 'pixelated'
                  }} 
                  aria-hidden="true"
                >
                  <path d="M 6.625 6.25 L 10.375 6.25 C 10.72 6.25 11 6.586 11 7 C 11 7.414 10.72 7.75 10.375 7.75 L 1.625 7.75 C 1.28 7.75 1 7.414 1 7 C 1 6.586 1.28 6.25 1.625 6.25 L 5.375 6.25 Z" fill="rgb(13, 13, 18)" />
                  <path d="M 7 12 L 12 7 L 7 2" fill="transparent" stroke="rgb(13, 13, 18)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
