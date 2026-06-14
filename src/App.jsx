import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PartnersMarquee from './components/PartnersMarquee';
import ThreatSimulator from './components/ThreatSimulator';
import ServicesTabs from './components/ServicesTabs';
import Integrations from './components/Integrations';
import Pricing from './components/Pricing';
import AuditForm from './components/AuditForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before it enters fully
      }
    );

    const targets = document.querySelectorAll('.fade-in-section');
    targets.forEach((t) => observer.observe(t));

    return () => {
      targets.forEach((t) => observer.unobserve(t));
    };
  }, []);

  return (
    <>
      <Navbar />
      
      <main style={{ width: '100%', overflowX: 'hidden', backgroundColor: '#050508' }}>
        {/* Section 1: Hero */}
        <Hero />
        
        {/* Section 2: Backed by Leaders Partners Marquee */}
        <div className="fade-in-section">
          <PartnersMarquee />
        </div>
        
        {/* Section 3: Threat Simulator */}
        <div className="fade-in-section">
          <ThreatSimulator />
        </div>
        
        {/* Section 4: Services and Calculator Tabs */}
        <div className="fade-in-section">
          <ServicesTabs />
        </div>
        
        {/* Section 5: Integrations Grid */}
        <div className="fade-in-section">
          <Integrations />
        </div>
        
        {/* Section 6: Pricing Cards */}
        <div className="fade-in-section">
          <Pricing />
        </div>
        
        {/* Section 7: Audit Intake Form & Video */}
        <div className="fade-in-section">
          <AuditForm />
        </div>
      </main>
      
      {/* Section 8: Footer */}
      <div className="fade-in-section">
        <Footer />
      </div>
    </>
  );
}

export default App;
