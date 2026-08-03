import React, { useState } from 'react';
import { personalInfo } from '../data/personalInfo';
import { Mail, MapPin, Send, Copy, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3.5rem' }} className="contact-grid">
          {/* Left Column: Contact Details */}
          <div>
            <div className="section-label">Get in Touch</div>
            <h2 className="section-heading">
              Let's Build Something Together
            </h2>
            <p className="section-description" style={{ marginBottom: '2.5rem' }}>
              I'm currently seeking new opportunities in AI, Data Science, and Full-Stack Engineering. Whether you have a question or just want to connect, my inbox is always open!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '0.75rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
                  <Mail size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginBottom: '0.1rem' }}>Email Address</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#F8FAFC' }}>
                    {personalInfo.contact.email}
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  style={{ background: 'transparent', border: 'none', color: copied ? '#10B981' : '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', padding: '0.5rem' }}
                  title="Copy Email"
                >
                  {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '0.75rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F59E0B' }}>
                  <MapPin size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginBottom: '0.1rem' }}>Location</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#F8FAFC' }}>
                    {personalInfo.contact.location}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <a href={personalInfo.contact.github} target="_blank" rel="noopener noreferrer" className="btn-icon" style={{ borderRadius: '50%', width: '44px', height: '44px' }}>
                <GithubIcon size={20} />
              </a>
              <a href={personalInfo.contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn-icon" style={{ borderRadius: '50%', width: '44px', height: '44px', color: '#3B82F6' }}>
                <LinkedinIcon size={20} />
              </a>
              <a href={personalInfo.contact.leetcode} target="_blank" rel="noopener noreferrer" className="btn-icon" style={{ borderRadius: '50%', width: '44px', height: '44px', color: '#F59E0B' }}>
                <LeetcodeIcon size={20} />
              </a>
            </div>
          </div>

          {/* Right Column: Mailto Form */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#F8FAFC', marginBottom: '1.5rem' }}>
              Send a Message
            </h3>
            
            <form 
              action={`https://formsubmit.co/${personalInfo.contact.email}`} 
              method="POST" 
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              {/* FormSubmit Configuration (Optional but recommended) */}
              <input type="hidden" name="_subject" value="New message from your Portfolio!" />
              <input type="hidden" name="_captcha" value="false" />
              
              <div>
                <label htmlFor="name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94A3B8', marginBottom: '0.4rem' }}>Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="John Doe"
                  required
                  style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '0.5rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', color: '#F8FAFC', fontSize: '0.95rem', outline: 'none' }}
                />
              </div>

              <div>
                <label htmlFor="subject" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94A3B8', marginBottom: '0.4rem' }}>Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  placeholder="Hello Neha!"
                  required
                  style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '0.5rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', color: '#F8FAFC', fontSize: '0.95rem', outline: 'none' }}
                />
              </div>

              <div>
                <label htmlFor="message" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94A3B8', marginBottom: '0.4rem' }}>Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4}
                  placeholder="I'd like to discuss an opportunity..."
                  required
                  style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '0.5rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', color: '#F8FAFC', fontSize: '0.95rem', outline: 'none', resize: 'vertical' }}
                />
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                style={{ width: '100%', padding: '0.9rem', justifyContent: 'center', marginTop: '0.5rem' }}
              >
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (min-width: 960px) {
          .contact-grid {
            grid-template-columns: 1fr 1.1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
