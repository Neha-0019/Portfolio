import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { GraduationCap, Trophy, FileText, Code2, Briefcase, Cpu } from 'lucide-react';

export const HeroMetrics: React.FC = () => {
  const metrics = [
    {
      label: 'CGPA',
      value: personalInfo.cgpa,
      icon: <GraduationCap size={20} style={{ color: '#8B5CF6' }} />,
      subtext: 'SRMIST B.Tech'
    },
    {
      label: 'HackVega 2.0',
      value: '4th',
      icon: <Trophy size={20} style={{ color: '#F59E0B' }} />,
      subtext: '₹10,000 Prize'
    },
    {
      label: 'Research',
      value: '1',
      icon: <FileText size={20} style={{ color: '#22D3EE' }} />,
      subtext: 'Published Paper'
    },
    {
      label: 'Projects',
      value: '7+',
      icon: <Code2 size={20} style={{ color: '#10B981' }} />,
      subtext: 'AI & Web Apps'
    },
    {
      label: 'Internships',
      value: '2',
      icon: <Briefcase size={20} style={{ color: '#8B5CF6' }} />,
      subtext: 'Industry Exp.'
    },
    {
      label: 'Technologies',
      value: '10+',
      icon: <Cpu size={20} style={{ color: '#F43F5E' }} />,
      subtext: 'Frameworks & Tools'
    }
  ];

  return (
    <div style={{ position: 'relative', marginTop: '-3rem', zIndex: 10, paddingBottom: '3rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '0.5rem',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {metric.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: '#F8FAFC', lineHeight: 1.2 }}>
                  {metric.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 600 }}>
                  {metric.subtext}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
