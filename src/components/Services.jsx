import React from 'react';
import { 
  Palette, 
  Globe, 
  Share2, 
  Check, 
  ArrowRight, 
  Tag, 
  Sparkles, 
  MessageSquare
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Services({ onOpenQuote }) {
  const { freelanceServices } = portfolioData;

  if (!freelanceServices || !freelanceServices.categories) {
    return null;
  }

  const getServiceIcon = (type) => {
    switch (type) {
      case 'palette': return <Palette size={22} />;
      case 'globe': return <Globe size={22} />;
      case 'share': return <Share2 size={22} />;
      default: return <Sparkles size={22} />;
    }
  };

  const handleScrollToProjects = () => {
    const projectsElement = document.getElementById('projects');
    if (projectsElement) {
      projectsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* ===================================================================
           1. SECTION IDENTITY & HEADER
           =================================================================== */}
        <div className="section-header">
          <div className="section-tag">{freelanceServices.heading}</div>
          <h2 className="section-title">{freelanceServices.headline}</h2>
          <p className="section-subtitle">
            {freelanceServices.description}
          </p>
          <div style={{ marginTop: '0.85rem' }}>
            <span className="badge badge-accent" style={{ fontSize: '0.8125rem', padding: '0.35rem 0.85rem' }}>
              {freelanceServices.badge}
            </span>
          </div>
        </div>

        {/* ===================================================================
           2. THREE SERVICE CATEGORIES CARDS
           =================================================================== */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: '2rem',
          marginBottom: '4.5rem'
        }}>
          {freelanceServices.categories.map((service) => (
            <article
              key={service.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2.25rem 2rem',
                position: 'relative'
              }}
            >
              <div>
                
                {/* Top: Number & Service Icon */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--accent-subtle)',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {getServiceIcon(service.iconType)}
                  </div>
                  <span className="mono" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-muted)' }}>
                    {service.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.625rem', lineHeight: 1.3 }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {service.description}
                </p>

                {/* Included Services List */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <div style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--text-muted)',
                    marginBottom: '0.75rem'
                  }}>
                    Included Solutions:
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {service.includedServices.slice(0, 6).map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <Check size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                    {service.includedServices.length > 6 && (
                      <li style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', paddingLeft: '1.4rem' }}>
                        + {service.includedServices.length - 6} more deliverables
                      </li>
                    )}
                  </ul>
                </div>

                {/* Suggested Pricing Box */}
                {service.pricingTiers && (
                  <div style={{
                    padding: '1.15rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.625rem' }}>
                      <Tag size={14} />
                      <span>Indicative Pricing (Budget-Friendly)</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {service.pricingTiers.map((tier, tIdx) => (
                        <div key={tIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8125rem' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>{tier.label}:</span>
                          <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>{tier.price}</span>
                        </div>
                      ))}
                    </div>
                    {service.priceNote && (
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.75rem', borderTop: '1px dashed var(--border-color)', paddingTop: '0.5rem' }}>
                        * {service.priceNote}
                      </div>
                    )}
                  </div>
                )}

              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenQuote(service.title)}
                  style={{ flex: 1.2, padding: '0.6rem 0.85rem', fontSize: '0.875rem' }}
                >
                  <span>Get a Quote</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleScrollToProjects}
                  style={{ flex: 1, padding: '0.6rem 0.85rem', fontSize: '0.875rem' }}
                >
                  <span>View Projects</span>
                </button>
              </div>

            </article>
          ))}
        </div>

        {/* ===================================================================
           3. BUDGET-FRIENDLY BRANDING HIGHLIGHT BANNER
           =================================================================== */}
        <div className="card" style={{
          padding: '2.5rem',
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          marginBottom: '5rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="badge badge-accent" style={{ fontSize: '0.8125rem' }}>
              {freelanceServices.budgetHighlight.badge}
            </span>
          </div>

          <h3 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
            {freelanceServices.budgetHighlight.title}
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1rem',
            marginTop: '1.5rem'
          }}>
            {freelanceServices.budgetHighlight.points.map((point, pIdx) => (
              <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <div style={{
                  width: '1.25rem',
                  height: '1.25rem',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-subtle)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '0.1rem'
                }}>
                  <Check size={12} />
                </div>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ===================================================================
           4. FREELANCE AVAILABILITY BANNER
           =================================================================== */}
        <div className="card" style={{
          padding: '3rem 2rem',
          textAlign: 'center',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          maxWidth: '820px',
          margin: '0 auto'
        }}>
          <h3 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.15rem)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            {freelanceServices.availability.headline}
          </h3>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 1.75rem auto', lineHeight: 1.65 }}>
            {freelanceServices.availability.description}
          </p>

          {/* Availability Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.625rem', marginBottom: '2rem' }}>
            {freelanceServices.availability.badges.map((b, bIdx) => (
              <span key={bIdx} className="badge" style={{ fontSize: '0.8125rem', padding: '0.35rem 0.85rem' }}>
                • {b}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenQuote()}
              style={{ padding: '0.75rem 1.75rem', fontSize: '0.9375rem' }}
            >
              <MessageSquare size={16} />
              <span>Discuss Your Project</span>
            </button>
            <a
              href="#contact"
              className="btn btn-secondary"
              style={{ padding: '0.75rem 1.75rem', fontSize: '0.9375rem' }}
            >
              <span>Contact Me</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
