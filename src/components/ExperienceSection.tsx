import React from 'react';
import { experienceData } from '../data/experienceData';
import { Calendar, Briefcase, BookOpen, Trophy, Users } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Internship':
        return <Briefcase size={18} style={{ color: '#8B5CF6' }} />;
      case 'Research':
        return <BookOpen size={18} style={{ color: '#22D3EE' }} />;
      case 'Achievement':
        return <Trophy size={18} style={{ color: '#F59E0B' }} />;
      case 'Leadership':
        return <Users size={18} style={{ color: '#10B981' }} />;
      default:
        return <Briefcase size={18} style={{ color: '#8B5CF6' }} />;
    }
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-label">Career & Accomplishments</div>
        <h2 className="section-heading">
          Experience & Journey
        </h2>
        <p className="section-description" style={{ marginBottom: '3.5rem' }}>
          Industry internships, research publications, hackathon accomplishments, and leadership experience ordered by timeline.
        </p>

        {/* Vertical Timeline Container */}
        <div style={{ position: 'relative', maxWidth: '850px', margin: '0 auto', paddingLeft: '2.5rem' }}>
          {/* Continuous Straight Vertical Timeline Line */}
          <div
            style={{
              position: 'absolute',
              top: '1.25rem',
              bottom: '1.25rem',
              left: '11px',
              width: '2px',
              background: 'linear-gradient(180deg, #8B5CF6 0%, #22D3EE 60%, rgba(139, 92, 246, 0.2) 100%)',
              zIndex: 1
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
            {experienceData.map((item) => (
              <div key={item.id} style={{ position: 'relative' }}>
                {/* Perfectly Centered Timeline Node Circle */}
                <div
                  style={{
                    position: 'absolute',
                    left: '-2.5rem',
                    top: '1.25rem',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#070B14',
                    border: '2px solid #8B5CF6',
                    boxShadow: '0 0 12px rgba(139, 92, 246, 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2
                  }}
                >
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22D3EE' }} />
                </div>

                {/* Event Card */}
                <div className="glass-card" style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '0.5rem',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {getTypeIcon(item.type)}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F8FAFC' }}>
                          {item.title}
                        </h3>
                        <div style={{ fontSize: '0.925rem', fontWeight: 600, color: '#22D3EE' }}>
                          {item.organization}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.8rem',
                        color: '#94A3B8',
                        background: 'rgba(255, 255, 255, 0.03)',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '0.375rem',
                        border: '1px solid rgba(255, 255, 255, 0.06)'
                      }}
                    >
                      <Calendar size={13} style={{ color: '#8B5CF6' }} />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <p style={{ color: '#94A3B8', fontSize: '0.925rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                    {item.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          fontSize: '0.725rem',
                          fontWeight: 500,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '0.375rem',
                          background: 'rgba(255, 255, 255, 0.04)',
                          color: '#CBD5E1',
                          border: '1px solid rgba(255, 255, 255, 0.06)'
                        }}
                      >
                        {skill}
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
};
