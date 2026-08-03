import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { GraduationCap, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const focusAreas = [
    'Machine Learning',
    'Computer Vision',
    'Python',
    'Flask',
    'React',
    'Full Stack Development',
    'Research',
    'AI Applications'
  ];

  return (
    <section id="about" className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }} className="about-grid">
          {/* Left Column: Bio & Core Focus */}
          <div>
            <div className="section-label">Background & Focus</div>
            <h2 className="section-heading">
              About Me
            </h2>
            <p className="section-description" style={{ marginBottom: '1.75rem' }}>
              I am a final-year Computer Science Engineering undergraduate student at <strong>SRM Institute of Science and Technology, Chennai</strong> (CGPA: <strong>9.34/10</strong>). My technical journey spans machine learning, computer vision algorithms, web development, and research.
            </p>
            <p style={{ color: '#94A3B8', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2.25rem' }}>
              I focus on building user-centric, intelligent applications that combine machine learning models with responsive full-stack interfaces. From publishing CNN-LSTM research to competing in national hackathons, I enjoy solving practical problems with modern software tools.
            </p>

            {/* Core Focus Area Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', marginBottom: '2rem' }}>
              {focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '0.5rem',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: '#F8FAFC'
                  }}
                >
                  <CheckCircle2 size={14} style={{ color: '#22D3EE' }} />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Photo & Education Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Minimalist Profile Photo */}
            <div 
              style={{
                width: '100%',
                maxWidth: '260px',
                aspectRatio: '4/5',
                overflow: 'hidden',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                background: '#09090B',
                margin: '0 auto'
              }}
            >
              <img 
                src="/profile.jpg" 
                alt={personalInfo.name} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  filter: 'grayscale(100%) contrast(1.1) brightness(0.9)',
                  transition: 'all 0.5s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'grayscale(0%) contrast(1.05) brightness(1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'grayscale(100%) contrast(1.1) brightness(0.9)';
                }}
              />
            </div>

            {/* Clean Education Card (SRMIST Only) */}
            <div className="glass-card" style={{ padding: '2rem', borderLeft: '4px solid #7C3AED' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <GraduationCap size={26} style={{ color: '#7C3AED' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#F8FAFC' }}>
                  Education
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ fontWeight: 800, color: '#F8FAFC', fontSize: '1.15rem' }}>
                  {personalInfo.institution}
                </div>
                <div style={{ color: '#22D3EE', fontSize: '0.95rem', fontWeight: 600 }}>
                  {personalInfo.degree}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <span className="badge" style={{ fontSize: '0.9rem', padding: '0.35rem 0.85rem' }}>
                    CGPA: {personalInfo.cgpa} / 10.0
                  </span>
                  <span style={{ color: '#94A3B8', fontSize: '0.875rem', fontWeight: 500 }}>
                    {personalInfo.graduationYears}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .about-grid {
            grid-template-columns: 1.2fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
