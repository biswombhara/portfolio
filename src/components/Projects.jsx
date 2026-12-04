import React, { useState } from 'react';
import { ExternalLink, Github, FolderGit2, Check, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');

  // Extract unique categories for filter tabs
  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal-init">
          <div className="section-tag">Featured Work</div>
          <h2 className="section-title">Production Projects & Architecture</h2>
          <p className="section-subtitle">
            A selection of high-performance web applications, design systems, and enterprise tools engineered with strict quality standards.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="reveal-init" style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.625rem',
          marginBottom: '2.5rem'
        }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn ${filter === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.5rem 1.15rem', fontSize: '0.875rem' }}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid reveal-stagger" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
          gap: '2rem'
        }}>
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="card reveal-init"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem',
                position: 'relative'
              }}
            >
              <div>
                
                {/* Project Header: Category & Direct Links */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.25rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: '2.25rem',
                      height: '2.25rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--accent-subtle)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FolderGit2 size={18} />
                    </div>
                    <span className="badge" style={{ fontSize: '0.75rem' }}>
                      {project.category}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        className="btn-icon"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Source code for ${project.title}`}
                        title="View Source Code"
                        style={{ width: '2rem', height: '2rem' }}
                      >
                        <Github size={15} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="btn-icon"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        title="Open Live Preview"
                        style={{ width: '2rem', height: '2rem' }}
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 style={{
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '0.35rem',
                  letterSpacing: '-0.02em'
                }}>
                  {project.title}
                </h3>
                <div style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'var(--accent)',
                  marginBottom: '1rem'
                }}>
                  {project.tagline}
                </div>

                {/* Description */}
                <p style={{
                  fontSize: '0.9375rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: '1.5rem'
                }}>
                  {project.description}
                </p>

                {/* Key Features Bullet Points */}
                {project.keyFeatures && project.keyFeatures.length > 0 && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: 'var(--text-muted)',
                      marginBottom: '0.625rem'
                    }}>
                      Key Highlights
                    </div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {project.keyFeatures.map((feat, fIdx) => (
                        <li key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                          <Check size={14} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.15rem' }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>

              {/* Technologies Badges & Action Buttons */}
              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className="badge badge-accent" style={{ fontSize: '0.7rem' }}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="btn btn-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ flex: 1, padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      className="btn btn-secondary"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ flex: 1, padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
