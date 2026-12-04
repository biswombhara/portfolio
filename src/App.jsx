import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
// import BeyondCode from './components/BeyondCode';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BackgroundEffect from './components/BackgroundEffect';
import EnquiryModal from './components/EnquiryModal';

import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollReveal } from './hooks/useScrollReveal';

// Note: Add 'services' back to SECTION_IDS when re-enabling <Services />
const SECTION_IDS = ['home', 'about', 'skills', 'experience', 'projects', 'certifications', 'contact'];

function isBeyondCodeRoute() {
  return window.location.hash === '#/beyond-code' || window.location.pathname === '/beyond-code';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS, 120);
  // Temporarily locked to 'home' while Beyond Code page is commented out
  const [currentPage, setCurrentPage] = useState('home');
  // const [currentPage, setCurrentPage] = useState(() => (isBeyondCodeRoute() ? 'beyond-code' : 'home'));

  // Enquiry Modal state
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState('');

  const handleOpenQuote = (serviceName = '') => {
    setQuoteService(serviceName);
    setIsQuoteOpen(true);
  };

  // Initialize scroll observer animations
  useScrollReveal();

  // Sync browser back/forward & hash changes
  useEffect(() => {
    const syncRoute = () => {
      // setCurrentPage(isBeyondCodeRoute() ? 'beyond-code' : 'home');
      setCurrentPage('home');
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Update tab title per page
  useEffect(() => {
    document.title = currentPage === 'beyond-code'
      ? 'Beyond Code | Biswombhara Patra'
      : 'Biswombhara Patra';
  }, [currentPage]);

  const handleNavigate = useCallback((page, sectionHref = '#home') => {
    if (page === 'beyond-code') {
      if (window.location.hash !== '#/beyond-code') {
        window.history.pushState(null, '', '#/beyond-code');
      }
      setCurrentPage('beyond-code');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const wasBeyondCode = currentPage === 'beyond-code';
    if (window.location.hash === '#/beyond-code' || window.location.pathname === '/beyond-code') {
      window.history.pushState(null, '', sectionHref);
    }
    setCurrentPage('home');

    const scrollToTarget = () => {
      const targetElement = document.querySelector(sectionHref);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (wasBeyondCode) {
      setTimeout(scrollToTarget, 60);
    } else {
      scrollToTarget();
    }
  }, [currentPage]);

  return (
    <>
      {/* Background Ambient Effect & Architectural Grid */}
      <BackgroundEffect theme={theme} />

      {/* Accessibility: Skip to Main Content */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Navigation */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />
      
      {/* Smooth Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Page Switch: Portfolio Home vs. Beyond Code Entertainment Page (temporarily commented out) */}
      {/* {currentPage === 'beyond-code' ? (
        <BeyondCode
          onBack={() => handleNavigate('home', '#home')}
          onOpenContact={() => handleNavigate('home', '#contact')}
        />
      ) : ( */}
        <main id="main-content">
          <Hero />
          <About />
          {/* <Services onOpenQuote={handleOpenQuote} /> */}
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Contact />
        </main>
      {/* )} */}

      {/* Footer (with Instagram & YouTube icons) */}
      <Footer onNavigate={handleNavigate} />

      {/* Freelance Services Quote Enquiry Modal */}
      <EnquiryModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialService={quoteService}
      />
    </>
  );
}
