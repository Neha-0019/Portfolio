import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { HeroCanvas } from './HeroCanvas';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '5rem',
        background: '#09090B',
        overflow: 'hidden'
      }}
    >
      {/* Background Technical Texture */}
      <HeroCanvas />

      {/* Very subtle violet vignette for depth */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(124, 58, 237, 0.05) 0%, #09090B 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          
          <h1
            style={{
              fontSize: '4.5rem',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.035em',
              color: '#F8FAFC',
              marginBottom: '1.25rem'
            }}
          >
            {personalInfo.name}
          </h1>

          <p
            style={{
              fontSize: '1.25rem',
              fontWeight: 400,
              color: '#94A3B8',
              lineHeight: 1.6,
              marginBottom: '1.75rem',
              maxWidth: '800px',
              fontFamily: 'var(--font-heading)'
            }}
          >
            Building intelligent software that blends Artificial Intelligence, Machine Learning, and modern web development to solve real-world challenges.
          </p>

          {/* Minimal Inline Metrics String */}
          <div 
            style={{ 
              display: 'flex', 
              flexWrap: 'wrap',
              alignItems: 'center', 
              gap: '0.75rem',
              fontFamily: 'monospace',
              fontSize: '0.85rem',
              color: '#7C3AED',
              marginBottom: '3rem'
            }}
          >
            <span>9.34 CGPA SRMIST</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span>4th Place HackVega</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span>1 Research Publication</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span>2 Internships</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <a href="#projects" className="btn-primary" style={{ background: '#7C3AED', borderColor: '#7C3AED', boxShadow: 'none' }}>
              <span>View Projects</span>
            </a>

            <a
              href={personalInfo.contact.driveResume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FileText size={16} style={{ color: '#7C3AED' }} />
              <span>Resume</span>
            </a>
            
            <div style={{ width: '1px', height: '24px', background: 'rgba(255, 255, 255, 0.1)', margin: '0 0.5rem' }} />

            <a
              href={personalInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#94A3B8', padding: '0.5rem', display: 'flex' }}
            >
              <GithubIcon size={20} />
            </a>
            
            <a
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#94A3B8', padding: '0.5rem', display: 'flex' }}
            >
              <LinkedinIcon size={20} />
            </a>
          </div>

        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          h1 { font-size: 3rem !important; }
        }
      `}</style>
    </section>
  );
};
