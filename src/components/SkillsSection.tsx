import React from 'react';
import { Code2, Database, Cpu, Wrench, BookOpen } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Array<{ name: string; level: string; percentage: number }>;
}

export const SkillsSection: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: "Languages",
      icon: <Code2 size={20} style={{ color: '#22D3EE' }} />,
      skills: [
        { name: "Python", level: "Advanced", percentage: 95 },
        { name: "JavaScript", level: "Proficient", percentage: 90 },
        { name: "SQL", level: "Proficient", percentage: 90 },
        { name: "HTML / CSS", level: "Advanced", percentage: 92 },
        { name: "C++", level: "Proficient", percentage: 85 }
      ]
    },
    {
      title: "Frameworks & Web",
      icon: <Cpu size={20} style={{ color: '#8B5CF6' }} />,
      skills: [
        { name: "React.js", level: "Advanced", percentage: 90 },
        { name: "Flask", level: "Advanced", percentage: 90 },
        { name: "Pandas & NumPy", level: "Advanced", percentage: 92 },
        { name: "Scikit-learn", level: "Proficient", percentage: 88 },
        { name: "Vite", level: "Proficient", percentage: 88 },
        { name: "Spring Boot", level: "Intermediate", percentage: 80 }
      ]
    },
    {
      title: "AI & Data Science",
      icon: <BookOpen size={20} style={{ color: '#C084FC' }} />,
      skills: [
        { name: "Machine Learning", level: "Advanced", percentage: 90 },
        { name: "Computer Vision", level: "Proficient", percentage: 88 },
        { name: "Power BI", level: "Proficient", percentage: 85 },
        { name: "Tableau", level: "Proficient", percentage: 80 },
        { name: "Excel (Advanced)", level: "Proficient", percentage: 85 }
      ]
    },
    {
      title: "Tools & Databases",
      icon: <Database size={20} style={{ color: '#10B981' }} />,
      skills: [
        { name: "Git / GitHub", level: "Advanced", percentage: 92 },
        { name: "PostgreSQL", level: "Proficient", percentage: 88 },
        { name: "SQLite", level: "Proficient", percentage: 88 },
        { name: "VS Code", level: "Advanced", percentage: 95 },
        { name: "Jupyter Notebook", level: "Advanced", percentage: 92 }
      ]
    },
    {
      title: "Core CS & Engineering Concepts",
      icon: <Wrench size={20} style={{ color: '#F59E0B' }} />,
      skills: [
        { name: "DSA (Data Structures & Algorithms)", level: "Proficient", percentage: 88 },
        { name: "OOP (Object-Oriented Programming)", level: "Advanced", percentage: 90 },
        { name: "DBMS", level: "Proficient", percentage: 88 },
        { name: "Operating Systems", level: "Proficient", percentage: 85 },
        { name: "Computer Networks", level: "Proficient", percentage: 85 },
        { name: "REST API Design", level: "Advanced", percentage: 92 },
        { name: "JWT Authentication", level: "Proficient", percentage: 88 },
        { name: "Distributed Systems", level: "Proficient", percentage: 85 },
        { name: "Multi-threading", level: "Proficient", percentage: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div style={{ marginBottom: '3rem' }}>
          <div className="section-label">Capabilities & Resume Stack</div>
          <h2 className="section-heading">
            Skills & Technical Stack
          </h2>
          <p className="section-description">
            Organized proficiencies across programming languages, AI/ML tools, databases, frameworks, and CS fundamentals.
          </p>
        </div>

        {/* Clean Spacious Category Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="glass-card"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              {/* Category Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1rem' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '0.5rem',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#F8FAFC' }}>
                  {cat.title}
                </h3>
              </div>

              {/* Minimalist Skill Items List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {cat.skills.map((skill) => (
                  <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ fontWeight: 600, color: '#F8FAFC' }}>{skill.name}</span>
                      <span style={{ fontSize: '0.775rem', fontWeight: 600, color: '#22D3EE' }}>{skill.percentage}%</span>
                    </div>

                    {/* Subtle Slim Progress Bar Line */}
                    <div
                      style={{
                        width: '100%',
                        height: '4px',
                        borderRadius: '9999px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          width: `${skill.percentage}%`,
                          height: '100%',
                          borderRadius: '9999px',
                          background: 'linear-gradient(90deg, #8B5CF6 0%, #22D3EE 100%)'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
