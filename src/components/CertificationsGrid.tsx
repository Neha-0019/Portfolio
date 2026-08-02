import React from 'react';
import { certificationsData } from '../data/certificationsData';
import { Award } from 'lucide-react';

export const CertificationsGrid: React.FC = () => {
  return (
    <section className="section section-surface">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Credentials</div>
          <h2 className="section-heading">
            Certifications & <span>verified learning.</span>
          </h2>
          <p className="section-description">
            Credentials across Oracle Cloud, AWS, Deloitte & Accenture simulations, and NPTEL core CS curricula.
          </p>
        </div>

        <div className="cert-grid">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card cert-card"
            >
              <div className="cert-icon">
                <Award size={20} style={{ color: '#C4B5FD' }} />
              </div>
              <div className="cert-text">
                <div className="cert-category">{cert.category}</div>
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">Issued by {cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
