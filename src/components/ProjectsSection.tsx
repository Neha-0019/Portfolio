import React from 'react';
import { projectsData } from '../data/projectsData';
import { ExternalLink, Folder } from 'lucide-react';
import { GithubIcon } from './Icons';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-label">Featured Work</div>
        <h2 className="section-heading">
          Projects & Applications
        </h2>
        <p className="section-description" style={{ marginBottom: '3.5rem' }}>
          A curated collection of machine learning systems, full-stack web applications, research implementations, and backend tools.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                padding: '1.75rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                position: 'relative'
              }}
            >
              <div>
                {/* Clean Integrated Header Bar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <span className="badge" style={{ fontSize: '0.775rem' }}>
                    {project.category}
                  </span>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '0.5rem',
                      background: 'rgba(139, 92, 246, 0.12)',
                      border: '1px solid rgba(139, 92, 246, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#22D3EE'
                    }}
                  >
                    <Folder size={16} />
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '0.35rem' }}>
                  {project.title}
                </h3>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#22D3EE', marginBottom: '1rem' }}>
                  {project.tagline}
                </div>

                {/* Description */}
                <p style={{ color: '#94A3B8', fontSize: '0.925rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                  {project.description}
                </p>

                {/* Technology Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.75rem' }}>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        padding: '0.2rem 0.6rem',
                        borderRadius: '0.375rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        color: '#CBD5E1',
                        border: '1px solid rgba(255, 255, 255, 0.06)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ flex: 1, padding: '0.6rem 0.85rem', fontSize: '0.825rem' }}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ flex: 1, padding: '0.6rem 0.85rem', fontSize: '0.825rem' }}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
