import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'About', href: '#about', page: 'home' },
  // { label: 'Services', href: '#services', page: 'home' },
  { label: 'Skills', href: '#skills', page: 'home' },
  { label: 'Experience', href: '#experience', page: 'home' },
  { label: 'Projects', href: '#projects', page: 'home' },
  { label: 'Credentials', href: '#certifications', page: 'home' },
  // { label: 'Beyond Code', href: '#/beyond-code', page: 'beyond-code' },
  { label: 'Contact', href: '#contact', page: 'home' }
];

export default function Navbar({ theme, toggleTheme, activeSection, currentPage = 'home', onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { personal } = portfolioData;

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(item.page || 'home', item.href);
      return;
    }
    const targetElement = document.querySelector(item.href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-container">
          {/* Brand Logo & Name */}
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => handleLinkClick(e, { href: '#home', page: 'home' })}
            aria-label={`${personal.name} - Home`}
          >
            <img
              src={personal.logoUrl}
              alt={`${personal.name} logo`}
              className="nav-logo-img"
            />
            <span>{personal.name}</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="nav-menu" aria-label="Main Navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = item.page === 'beyond-code'
                  ? currentPage === 'beyond-code'
                  : currentPage === 'home' && activeSection === sectionId;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      onClick={(e) => handleLinkClick(e, item)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions: Theme Toggle & Mobile Menu Trigger */}
          <div className="nav-actions">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      <div
        className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside
        className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-drawer-header">
          <div className="nav-brand">
            <img
              src={personal.logoUrl}
              alt={`${personal.name} logo`}
              className="nav-logo-img"
            />
            <span>{personal.name}</span>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <ul className="mobile-nav-links">
          {NAV_ITEMS.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = item.page === 'beyond-code'
              ? currentPage === 'beyond-code'
              : currentPage === 'home' && activeSection === sectionId;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mobile-drawer-footer">
          <a
            href={personal.resumeUrl}
            className="btn btn-secondary"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={16} />
            <span>Download Resume</span>
          </a>
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={(e) => handleLinkClick(e, { href: '#contact', page: 'home' })}
          >
            <span>Get in Touch</span>
          </a>
        </div>
      </aside>
    </>
  );
}
