import React, { useState } from 'react';
import { 
  Code2, 
  Layers, 
  Layout, 
  Server, 
  Database, 
  Wrench, 
  Cpu, 
  CheckCircle2 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;
  const categories = Object.keys(skills);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Programming Languages': return <Code2 size={18} />;
      case 'SAP Technologies': return <Layers size={18} />;
      case 'Frontend Development': return <Layout size={18} />;
      case 'Backend Technologies': return <Server size={18} />;
      case 'Databases': return <Database size={18} />;
      case 'Developer Tools': return <Wrench size={18} />;
      default: return <Cpu size={18} />;
    }
  };

  const displayedCategories = selectedCategory === 'All' 
    ? categories 
    : [selectedCategory];

  return (
    <section id="skills" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal-init">
          <div className="section-tag">Technical Competencies</div>
          <h2 className="section-title">Skills & Tooling Stack</h2>
          <p className="section-subtitle">
            A comprehensive inventory of technologies, frameworks, and enterprise platforms I utilize to build production software.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="reveal-init" style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.625rem',
          marginBottom: '2.5rem'
        }}>
          <button
            type="button"
            className={`btn ${selectedCategory === 'All' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.5rem 1.15rem', fontSize: '0.875rem' }}
            onClick={() => setSelectedCategory('All')}
          >
            All Categories ({categories.length})
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.5rem 1.15rem', fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              onClick={() => setSelectedCategory(category)}
            >
              {getCategoryIcon(category)}
              <span>{category}</span>
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="reveal-stagger" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.75rem'
        }}>
          {displayedCategories.map((category) => (
            <div key={category} className="card reveal-init" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column' }}>
              
              {/* Category Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                paddingBottom: '1rem',
                marginBottom: '1.25rem',
                borderBottom: '1px solid var(--border-color)'
              }}>
                <div style={{
                  width: '2rem',
                  height: '2rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--accent-subtle)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getCategoryIcon(category)}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {category}
                </h3>
              </div>

              {/* Skill Badges / List */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', flex: 1, alignContent: 'flex-start' }}>
                {skills[category].map((skill) => {
                  const skillName = typeof skill === 'string' ? skill : skill.name;
                  return (
                    <div
                      key={skillName}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.45rem 0.85rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--badge-bg)',
                        border: '1px solid var(--badge-border)',
                        fontSize: '0.8125rem',
                        fontWeight: 500,
                        color: 'var(--badge-text)',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      <CheckCircle2 size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <span>{skillName}</span>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
