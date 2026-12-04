import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const [titleIndex, setTitleIndex] = useState(0);

  // Subtle title cycling effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personal.titles.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [personal.titles.length]);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="section hero-section" style={{ minHeight: '88vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          
          {/* Availability Status Badge */}
          {personal.availability.status && (
            <div className="animate-fade-in-up" style={{ marginBottom: '1.5rem' }}>
              <div className="status-indicator">
                <span className="status-dot" aria-hidden="true" />
                <span>{personal.availability.text}</span>
              </div>
            </div>
          )}

          {/* Professional Greeting */}
          <div className="animate-fade-in-up delay-1" style={{ marginBottom: '0.5rem' }}>
            <span className="mono" style={{ fontSize: '1rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.04em' }}>
              {personal.greeting}
            </span>
          </div>

          {/* Main Name Heading */}
          <h1 className="hero-title animate-fade-in-up delay-2" style={{
            fontSize: 'clamp(2.75rem, 6vw, 4.25rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            {personal.name}
          </h1>

          {/* Dynamic Professional Designation */}
          <div className="hero-subtitle animate-fade-in-up delay-3" style={{
            fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}>
            <span>Specializing in</span>
            <span style={{
              color: 'var(--accent)',
              borderBottom: '2px solid var(--accent)',
              paddingBottom: '2px',
              transition: 'all 0.3s ease'
            }}>
              {personal.titles[titleIndex]}
            </span>
          </div>

          {/* Engaging Bio Introduction */}
          <p className="animate-fade-in-up delay-4" style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.2rem)',
            lineHeight: 1.7,
            color: 'var(--text-secondary)',
            marginBottom: '2.25rem',
            maxWidth: '680px'
          }}>
            {personal.bio}
          </p>

          {/* Location & Quick Info */}
          <div className="animate-fade-in-up delay-4" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
            fontSize: '0.875rem',
            color: 'var(--text-muted)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={15} style={{ color: 'var(--accent)' }} />
              <span>{personal.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={15} style={{ color: 'var(--accent)' }} />
              <span>Frontend Architecture & SAP Integration</span>
            </div>
          </div>

          {/* Two Primary Action Buttons + Social Icons */}
          <div className="hero-cta-group animate-fade-in-up delay-5" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => handleScrollTo(e, '#projects')}
            >
              <span>View My Projects</span>
              <ArrowRight size={16} />
            </a>

            <a
              href={personal.resumeUrl}
              className="btn btn-secondary"
              download="Resume_Alex_Morgan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title="Download Resume in PDF format"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginLeft: '0.5rem' }}>
              <a
                href={personal.socialLinks.github}
                className="btn-icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.socialLinks.linkedin}
                className="btn-icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={personal.socialLinks.email}
                className="btn-icon"
                aria-label="Send Email"
                title="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Key Stats Row */}
          {/* <div className="hero-stats-row animate-fade-in-up delay-5" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
            marginTop: '3.75rem',
            paddingTop: '2.5rem',
            borderTop: '1px solid var(--border-color)'
          }}>
            {personal.stats.map((stat, idx) => (
              <div key={idx} style={{ textAlign: 'left' }}>
                <div style={{
                  fontSize: 'clamp(1.5rem, 2.8vw, 2rem)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.2
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-muted)',
                  fontWeight: 500,
                  marginTop: '0.25rem'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div> */}

        </div>
      </div>
    </section>
  );
}
