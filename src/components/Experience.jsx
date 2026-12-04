import React from 'react';
import { Briefcase, Calendar, MapPin, Award, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section" style={{ backgroundColor: 'var(--bg-secondary-glass)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', transition: 'background-color var(--transition-theme)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal-init">
          <div className="section-tag">Career Journey</div>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            A history of technical leadership, architectural decisions, and enterprise solutions delivered across high-scale teams.
          </p>
        </div>

        {/* Timeline Container */}
        <div style={{ position: 'relative', maxWidth: '860px', margin: '0 auto' }}>
          
          {/* Vertical Timeline Guide Line */}
          <div style={{
            position: 'absolute',
            top: '1rem',
            bottom: '1rem',
            left: '1.25rem',
            width: '2px',
            backgroundColor: 'var(--border-color)',
            zIndex: 0
          }} />

          {/* Timeline Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {experience.map((item, index) => (
              <div
                key={index}
                className="timeline-item reveal-init"
                style={{
                  position: 'relative',
                  paddingLeft: '3.5rem'
                }}
              >
                {/* Timeline Node Marker */}
                <div
                  className="timeline-marker"
                  style={{
                    position: 'absolute',
                    left: '0.45rem',
                    top: '1.25rem',
                    width: '1.65rem',
                    height: '1.65rem',
                    borderRadius: '50%',
                    backgroundColor: index === 0 ? 'var(--accent)' : 'var(--bg-card)',
                    border: '2px solid var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: index === 0 ? '#FFFFFF' : 'var(--accent)',
                    zIndex: 1,
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  aria-hidden="true"
                >
                  <Briefcase size={12} />
                </div>

                {/* Experience Card */}
                <div className="card" style={{ padding: '2rem' }}>
                  
                  {/* Top Row: Role, Company, Duration */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                        {item.role}
                      </h3>
                      <div style={{
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        flexWrap: 'wrap'
                      }}>
                        <span>{item.company}</span>
                        <span style={{ color: 'var(--text-muted)' }}>•</span>
                        <span className="badge" style={{ fontSize: '0.75rem' }}>{item.type}</span>
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      gap: '0.25rem',
                      fontSize: '0.8125rem',
                      color: 'var(--text-muted)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 500 }}>
                        <Calendar size={14} />
                        <span>{item.duration}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MapPin size={14} />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: '0.9375rem', marginBottom: '1.25rem', color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>

                  {/* Responsibilities */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                      Key Responsibilities & Deliverables
                    </div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                      {item.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                          <Check size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.2rem' }} />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  {item.achievements && item.achievements.length > 0 && (
                    <div style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      marginBottom: '1.25rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.8125rem' }}>
                        <Award size={15} style={{ color: 'var(--accent)' }} />
                        <span>Highlighted Impact</span>
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        {item.achievements.map((ach, aIdx) => (
                          <li key={aIdx} style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                            • {ach}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                    {item.technologies.map((tech) => (
                      <span key={tech} className="badge badge-accent">
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
