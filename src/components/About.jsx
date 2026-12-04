import React from 'react';
import { User, Briefcase, GraduationCap, MapPin, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  const quickFacts = [
    { icon: <Briefcase size={16} />, label: 'Current Role', value: `${personal.role} • Wipro` },
    { icon: <GraduationCap size={16} />, label: 'Education', value: 'B.Tech in Computer Science & Engineering' },
    { icon: <MapPin size={16} />, label: 'Location', value: personal.location },
    { icon: <User size={16} />, label: 'Primary Focus', value: 'SAP ABAP (RAP & CDS) + Full-Stack Web' }
  ];

  const keyStrengths = [
    { title: 'Enterprise SAP Expertise', desc: 'Developing end-to-end solutions using ABAP RAP, CDS View Entities, and OData services.' },
    { title: 'Full-Stack Capabilities', desc: 'Building responsive, fast web interfaces with React.js, Node.js, and modern CSS.' },
    { title: 'Problem Solving & Quality', desc: 'Committed to clean architecture, fast execution, and thorough testing.' }
  ];

  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary-glass)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', transition: 'background-color var(--transition-theme)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">About Me</div>
          <h2 className="section-title">A Brief Introduction</h2>
          <p className="section-subtitle">
            Who I am, what I specialize in, and what I bring to engineering teams.
          </p>
        </div>

        {/* Simple & Clean 2-Column Layout */}
        <div className="about-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.25fr 1fr',
          gap: '2.5rem',
          alignItems: 'start'
        }}>
          
          {/* Left: Clear, Honest Professional Summary */}
          <div className="card" style={{ padding: '2.25rem 2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Professional Summary
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem', fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              <p>
                I am an <strong style={{ color: 'var(--text-primary)' }}>SAP ABAP Developer</strong> at Wipro, working on enterprise ERP workflows, ABAP RESTful Application Programming (RAP), CDS View Entities, and OData V4 services.
              </p>
              <p>
                In addition to enterprise SAP systems, I have a strong foundation in <strong style={{ color: 'var(--text-primary)' }}>Full-Stack Web Development</strong> using React.js, Node.js, and modern web architectures. I enjoy designing clean, responsive interfaces that connect smoothly to backend APIs and databases.
              </p>
              <p>
                I value clean code, quick adaptation to new technologies, and straightforward communication to deliver reliable solutions on schedule.
              </p>
            </div>

            {/* Core Strengths */}
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                Key Competencies at a Glance
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {keyStrengths.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.2rem' }} />
                    <div style={{ fontSize: '0.875rem' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>{item.title}:</strong>{' '}
                      <span style={{ color: 'var(--text-secondary)' }}>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Quick Professional Snapshot */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
                Professional Snapshot
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '1.75rem' }}>
                {quickFacts.map((fact, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{
                      width: '2rem',
                      height: '2rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--accent-subtle)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {fact.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {fact.label}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600, marginTop: '0.15rem' }}>
                        {fact.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
                <a
                  href={personal.resumeUrl}
                  className="btn btn-primary"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ flex: 1, padding: '0.6rem 1rem', fontSize: '0.875rem' }}
                >
                  <FileText size={15} />
                  <span>Resume</span>
                </a>
                <a
                  href="#contact"
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: '0.6rem 1rem', fontSize: '0.875rem' }}
                >
                  <span>Contact</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Work Philosophy / Approach */}
            <div className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-primary)' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                💡 <strong style={{ color: 'var(--text-primary)' }}>Approach:</strong> "Writing clean, maintainable code with high attention to performance, whether building enterprise SAP workflows or modern web apps."
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
