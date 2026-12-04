import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Instagram, Youtube } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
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

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(link.page || 'home', link.href);
      return;
    }
    const targetElement = document.querySelector(link.href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{
      borderTop: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-secondary)',
      padding: '4rem 1.5rem 2.5rem 1.5rem',
      transition: 'background-color var(--transition-theme), border-color var(--transition-theme)'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        {/* Top Tier: Brand, Nav & Back to Top */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img
              src={personal.logoUrl}
              alt={`${personal.name} logo`}
              className="nav-logo-img"
            />
            <div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                {personal.name}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                {personal.role}
              </div>
            </div>
          </div>

          {/* Quick Nav Anchors */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap'
          }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Back to Top Button */}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={scrollToTop}
            aria-label="Back to top of page"
            title="Scroll back to top"
            style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Bottom Tier: Copyright, Socials & Credits */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.8125rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © {currentYear} {personal.name}. All rights reserved. Built with modern React & precision performance.
          </div>

          {/* Social Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <a
              href={personal.socialLinks.github}
              className="btn-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              style={{ width: '2rem', height: '2rem' }}
            >
              <Github size={14} />
            </a>
            <a
              href={personal.socialLinks.linkedin}
              className="btn-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              style={{ width: '2rem', height: '2rem' }}
            >
              <Linkedin size={14} />
            </a>
            {personal.socialLinks.instagram && (
              <a
                href={personal.socialLinks.instagram}
                className="btn-icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                title="Instagram"
                style={{ width: '2rem', height: '2rem' }}
              >
                <Instagram size={14} />
              </a>
            )}
            {personal.socialLinks.youtube && (
              <a
                href={personal.socialLinks.youtube}
                className="btn-icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel"
                title="YouTube"
                style={{ width: '2rem', height: '2rem' }}
              >
                <Youtube size={14} />
              </a>
            )}
            <a
              href={personal.socialLinks.email}
              className="btn-icon"
              aria-label="Email Address"
              style={{ width: '2rem', height: '2rem' }}
            >
              <Mail size={14} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
