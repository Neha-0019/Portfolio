import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { FileText } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav style={{ position: 'fixed', top: 0, width: '100%', zIndex: 100, background: 'rgba(7, 11, 20, 0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        <a href="#home" style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F8FAFC' }}>
            {personalInfo.name}
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#22D3EE', letterSpacing: '0.02em' }}>
            {personalInfo.role}
          </div>
        </a>

        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        <div>
          <a
            href={personalInfo.contact.driveResume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '0.5rem 1.1rem', fontSize: '0.875rem' }}
          >
            <FileText size={16} style={{ color: '#F8FAFC' }} />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </nav>
  );
};
