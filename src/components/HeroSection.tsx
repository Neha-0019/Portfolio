import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '88vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '7.5rem',
        paddingBottom: '4rem',
        background: 'radial-gradient(ellipse at 70% 30%, rgba(139, 92, 246, 0.12) 0%, rgba(7, 11, 20, 1) 75%)'
      }}
    >
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3.5rem', alignItems: 'center' }} className="hero-grid">
          {/* Left Column: Title, Tagline, About Text, CTAs */}
          <div>
            <div className="section-label">Portfolio & Profile</div>

            {/* Title */}
            <h1
              style={{
                fontSize: '2.75rem',
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                color: '#F8FAFC',
                marginBottom: '1rem'
              }}
              className="hero-headline"
            >
              {personalInfo.role}
            </h1>

            {/* Tagline */}
            <p
              style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: '#22D3EE',
                marginBottom: '1.5rem',
                lineHeight: 1.4
              }}
            >
              {personalInfo.tagline}
            </p>

            {/* About text */}
            <p
              style={{
                fontSize: '1.05rem',
                color: '#94A3B8',
                lineHeight: 1.7,
                marginBottom: '2.25rem',
                maxWidth: '620px'
              }}
            >
              {personalInfo.about}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="#projects" className="btn-primary">
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={personalInfo.contact.driveResume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FileText size={18} style={{ color: '#8B5CF6' }} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Professional Profile Photo Card */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: '270px',
                height: '270px',
                borderRadius: '50%',
                padding: '5px',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #22D3EE 100%)',
                boxShadow: '0 0 45px rgba(139, 92, 246, 0.35)',
                marginBottom: '1.75rem'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  background: '#101522'
                }}
              >
                <img
                  src="/profile.jpg"
                  alt={personalInfo.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 15%'
                  }}
                />
              </div>
            </div>

            {/* Social Links Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <a
                href={personalInfo.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#94A3B8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', transition: 'color 0.2s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                <GithubIcon size={18} />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#94A3B8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', transition: 'color 0.2s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                <LinkedinIcon size={18} style={{ color: '#3B82F6' }} />
                <span>LinkedIn</span>
              </a>

              <a
                href={personalInfo.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#94A3B8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', transition: 'color 0.2s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                <LeetcodeIcon size={18} style={{ color: '#F59E0B' }} />
                <span>LeetCode</span>
              </a>

              <a
                href={`mailto:${personalInfo.contact.email}`}
                style={{ color: '#94A3B8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', transition: 'color 0.2s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                <Mail size={18} style={{ color: '#10B981' }} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .hero-grid {
            grid-template-columns: 1.3fr 1fr !important;
          }
          .hero-headline {
            font-size: 3.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};
