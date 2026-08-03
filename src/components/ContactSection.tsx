import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const ContactSection: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await fetch(`https://formsubmit.co/ajax/${personalInfo.contact.email}`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      setStatus('success');
      form.reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error(error);
      setStatus('idle');
    }
  };

  return (
    <section id="contact" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7C3AED' }} />
            <span style={{ fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.1em', color: '#7C3AED', textTransform: 'uppercase' }}>
              Let's Connect
            </span>
          </div>
          <h2 style={{ fontSize: '3rem', fontWeight: 800, color: '#F8FAFC', letterSpacing: '-0.02em', margin: 0, fontFamily: 'var(--font-heading)' }}>
            Get In Touch
          </h2>
        </div>

        <div className="contact-grid">
          {/* Left Column: Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <p style={{ fontSize: '1.125rem', color: '#94A3B8', lineHeight: 1.7, maxWidth: '400px' }}>
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(124, 58, 237, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7C3AED' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.875rem', color: '#94A3B8', marginBottom: '0.25rem' }}>Email</div>
                  <a href={`mailto:${personalInfo.contact.email}`} style={{ color: '#F8FAFC', fontWeight: 600, textDecoration: 'none' }}>
                    {personalInfo.contact.email}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(124, 58, 237, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7C3AED' }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.875rem', color: '#94A3B8', marginBottom: '0.25rem' }}>Location</div>
                  <div style={{ color: '#F8FAFC', fontWeight: 600 }}>{personalInfo.contact.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#F8FAFC', marginBottom: '2rem' }}>
              Send me a message
            </h3>
            
            <form 
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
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
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '0.5rem',
                    color: '#F8FAFC',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#7C3AED'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                />
              </div>

              <div>
                <label htmlFor="email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94A3B8', marginBottom: '0.4rem' }}>Your Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '0.5rem',
                    color: '#F8FAFC',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#7C3AED'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                />
              </div>

              <div>
                <label htmlFor="message" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94A3B8', marginBottom: '0.4rem' }}>Message</label>
                <textarea 
                  id="message"
                  name="message"
                  placeholder="I'd like to discuss an opportunity..."
                  required
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '0.5rem',
                    color: '#F8FAFC',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease',
                    resize: 'vertical'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#7C3AED'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                />
              </div>

              <button 
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  width: '100%',
                  padding: '1rem',
                  background: status === 'success' ? '#10B981' : '#7C3AED',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: (status === 'submitting' || status === 'success') ? 'default' : 'pointer',
                  transition: 'all 0.2s ease',
                  marginTop: '0.5rem',
                  opacity: status === 'submitting' ? 0.7 : 1
                }}
              >
                {status === 'idle' && (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
                {status === 'submitting' && 'Sending...'}
                {status === 'success' && (
                  <>
                    Message Sent! <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
