import React, { useState } from 'react';
import { Award, GraduationCap, ExternalLink, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const { credentials } = portfolioData;
  const [activeTab, setActiveTab] = useState('certifications');

  const tabs = [
    { id: 'certifications', label: 'Certifications', count: credentials.certifications.length, icon: <Award size={16} /> },
    { id: 'education', label: 'Education', count: credentials.education.length, icon: <GraduationCap size={16} /> }
  ];

  return (
    <section id="certifications" className="section" style={{ backgroundColor: 'var(--bg-secondary-glass)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', transition: 'background-color var(--transition-theme)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal-init">
          <div className="section-tag">Credentials & Growth</div>
          <h2 className="section-title">Certifications & Education</h2>
          <p className="section-subtitle">
            Formal qualifications, vendor credentials, continuous learning programs, and professional honors.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="reveal-init" style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.625rem',
          marginBottom: '2.5rem'
        }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span style={{
                fontSize: '0.75rem',
                opacity: 0.85,
                backgroundColor: activeTab === tab.id ? 'rgba(255,255,255,0.25)' : 'var(--bg-secondary)',
                padding: '0.1rem 0.45rem',
                borderRadius: 'var(--radius-full)'
              }}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Active Tab Panel Content */}
        <div className="credentials-grid reveal-stagger" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.75rem'
        }}>
          
          {/* Certifications Tab */}
          {activeTab === 'certifications' && credentials.certifications.map((cert, idx) => (
            <div key={idx} className="card reveal-init" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="badge" style={{ fontSize: '0.75rem' }}>
                    {cert.issuer}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    <Calendar size={13} />
                    <span>Issued {cert.issueDate}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.75rem', lineHeight: 1.35 }}>
                  {cert.name}
                </h3>

                <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>
                  ID: {cert.credentialId}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                  {cert.skills.map((skill) => (
                    <span key={skill} className="badge badge-accent" style={{ fontSize: '0.7rem' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: '100%', padding: '0.5rem 1rem', fontSize: '0.8125rem' }}
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          ))}

          {/* Education Tab */}
          {activeTab === 'education' && credentials.education.map((edu, idx) => (
            <div key={idx} className="card reveal-init" style={{ padding: '2rem' }}>
              <div style={{
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--accent-subtle)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <GraduationCap size={20} />
              </div>

              <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                {edu.duration} • {edu.location}
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                {edu.degree}
              </h3>

              <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent)', marginBottom: '1rem' }}>
                {edu.institution}
              </div>

              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {edu.details}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
