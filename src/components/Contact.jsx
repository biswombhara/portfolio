import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Mail, Linkedin, Github, Copy, Check, Send, MapPin, Clock, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2C6.51 2 2.031 6.478 2.031 12c0 1.763.461 3.485 1.337 5.004L2 22l5.125-1.344A9.95 9.95 0 0 0 12.031 22c5.522 0 10-4.478 10-10S17.553 2 12.031 2Zm5.825 14.132c-.245.69-1.43 1.318-1.978 1.397-.511.074-1.158.105-1.871-.12-.435-.138-.993-.323-1.703-.63-2.992-1.292-4.946-4.304-5.095-4.504-.15-.2-1.216-1.617-1.216-3.084 0-1.466.768-2.187 1.04-2.486.273-.299.596-.374.794-.374.199 0 .398.002.572.011.183.009.429-.07.671.513.249.598.844 2.064.918 2.214.075.15.125.324.025.524-.1.199-.149.324-.298.499-.15.174-.314.39-.448.523-.15.15-.306.312-.131.612.174.299.776 1.281 1.667 2.075 1.145 1.021 2.111 1.338 2.41 1.488.299.149.473.124.648-.075.174-.2.747-.872.946-1.171.199-.299.398-.249.672-.15.274.1 1.741.821 2.04.971.299.15.498.224.573.349.075.125.075.722-.17 1.412Z" />
    </svg>
  );
}

export default function Contact() {
  const { contact, personal } = portfolioData;
  const formRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [showMaintenancePopup, setShowMaintenancePopup] = useState(false);

  // Close maintenance modal on Escape & lock background scroll while open
  useEffect(() => {
    if (!showMaintenancePopup) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowMaintenancePopup(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [showMaintenancePopup]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn('Clipboard copy failed', err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateRequiredFields = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return false;
    }
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ state: 'error', message: 'Please fill in all required fields.' });
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowMaintenancePopup(true);
  };

  const handlePopupWhatsApp = () => {
    setShowMaintenancePopup(false);
    if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
      handleWhatsAppSubmit();
      return;
    }
    setStatus({
      state: 'info',
      message: '👇 Fill in your details below and click "Send via WhatsApp" to chat right away!'
    });
    setTimeout(() => {
      document.getElementById('contact-name')?.focus();
    }, 80);
  };

  const handleWhatsAppSubmit = () => {
    if (!validateRequiredFields()) return;

    const cleanNumber = (contact.whatsappNumber || '').replace(/\D/g, '');
    if (!cleanNumber || cleanNumber.length < 10 || /x/i.test(contact.whatsappNumber || '')) {
      setStatus({
        state: 'error',
        message: 'WhatsApp number is not configured yet. Please add your number in portfolioData.js (contact.whatsappNumber).'
      });
      return;
    }

    const subjectText = formData.subject.trim() || 'Portfolio Inquiry';
    const whatsappMessage = [
      `Hi, I am ${formData.name.trim()}.`,
      ``,
      `Subject: ${subjectText}`,
      ``,
      `${formData.message.trim()}`,
      ``,
      `You can contact me at: ${formData.email.trim()}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    setStatus({ state: 'success', message: 'Opening WhatsApp with your message...' });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setStatus({ state: 'idle', message: '' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal-init">
          <div className="section-tag">Direct Communication</div>
          <h2 className="section-title">{contact.headline}</h2>
          <p className="section-subtitle">
            {contact.subheading}
          </p>
        </div>

        {/* Content Layout */}
        <div className="contact-wrapper" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.25fr',
          gap: '3.5rem',
          alignItems: 'start'
        }}>
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="reveal-left" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            
            {/* Primary Email Card with Quick Copy */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--accent-subtle)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    Direct Email
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {contact.email}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
                <a
                  href={`mailto:${contact.email}`}
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '0.55rem 1rem', fontSize: '0.875rem' }}
                >
                  <Mail size={15} />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyEmail}
                  style={{ padding: '0.55rem 1rem', fontSize: '0.875rem' }}
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check size={15} style={{ color: 'var(--status-dot)' }} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location & Working Rhythm */}
            <div className="card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <MapPin size={18} style={{ color: 'var(--accent)', marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9375rem' }}>
                      Location
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {contact.location}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Clock size={18} style={{ color: 'var(--accent)', marginTop: '0.2rem', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9375rem' }}>
                      Response Time
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {contact.availabilityNote}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Network Links */}
            <div className="card" style={{ padding: '1.75rem' }}>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '0.9375rem' }}>
                Professional Networks
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a
                  href={personal.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', gap: '0.75rem' }}
                >
                  <Linkedin size={18} style={{ color: 'var(--accent)' }} />
                  <span>Connect on LinkedIn</span>
                </a>
                <a
                  href={personal.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', gap: '0.75rem' }}
                >
                  <Github size={18} style={{ color: 'var(--accent)' }} />
                  <span>Review Code on GitHub</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="card reveal-right" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Send a Message
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
              Leave your details below to compose a direct inquiry.
            </p>

            <form ref={formRef} onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label
                  htmlFor="contact-name"
                  style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Jane Doe"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9375rem',
                    outline: 'none',
                    transition: 'border-color var(--transition-fast)'
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
                >
                  Your Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane.doe@example.com"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9375rem',
                    outline: 'none',
                    transition: 'border-color var(--transition-fast)'
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Project Consultation / Job Opportunity"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9375rem',
                    outline: 'none',
                    transition: 'border-color var(--transition-fast)'
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about your project, timeline, or engineering opportunity..."
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9375rem',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    transition: 'border-color var(--transition-fast)'
                  }}
                />
              </div>

              {status.message && (
                <div style={{
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.875rem',
                  backgroundColor: status.state === 'error'
                    ? 'rgba(239, 68, 68, 0.1)'
                    : status.state === 'info'
                      ? 'rgba(59, 130, 246, 0.1)'
                      : 'rgba(16, 185, 129, 0.1)',
                  color: status.state === 'error'
                    ? '#EF4444'
                    : status.state === 'info'
                      ? 'var(--accent)'
                      : '#10B981',
                  border: `1px solid ${
                    status.state === 'error'
                      ? 'rgba(239, 68, 68, 0.2)'
                      : status.state === 'info'
                        ? 'rgba(59, 130, 246, 0.25)'
                        : 'rgba(16, 185, 129, 0.2)'
                  }`
                }}>
                  {status.message}
                </div>
              )}

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '0.85rem',
                marginTop: '0.5rem'
              }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '0.85rem 1rem', fontSize: '0.95rem' }}
                >
                  <Send size={16} />
                  <span>Transmit Inquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="btn btn-whatsapp"
                  style={{ width: '100%', padding: '0.85rem 1rem', fontSize: '0.95rem' }}
                >
                  <WhatsAppIcon size={17} />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>

      {/* Expressive Emoji Maintenance Popup rendered via Portal above Navbar & Footer */}
      {showMaintenancePopup && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="maintenance-popup-title"
          onClick={() => setShowMaintenancePopup(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem'
          }}
        >
          <div
            className="card popup-card-enter"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '440px',
              padding: '2.25rem 2rem 2rem',
              textAlign: 'center',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--border-hover)',
              boxShadow: '0 24px 48px -12px rgba(15, 23, 42, 0.45)'
            }}
          >
            <button
              type="button"
              onClick={() => setShowMaintenancePopup(false)}
              aria-label="Close maintenance popup"
              className="btn-icon"
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                width: '2.1rem',
                height: '2.1rem',
                borderRadius: '50%'
              }}
            >
              <X size={16} />
            </button>

            {/* Expressive Emoji Stage */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
              padding: '0.85rem 1.35rem',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.16), rgba(236, 72, 153, 0.14))',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              fontSize: '2.25rem',
              lineHeight: 1,
              marginBottom: '1.25rem'
            }}>
              <span className="emoji-expressive-float" role="img" aria-label="Working under maintenance">🛠️</span>
              <span role="img" aria-label="Apologetic smile">😅</span>
              <span role="img" aria-label="Coffee break" style={{ fontSize: '1.65rem' }}>☕</span>
            </div>

            <div style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#F59E0B',
              marginBottom: '0.5rem'
            }}>
              🚧 Quick Maintenance Break
            </div>

            <h3
              id="maintenance-popup-title"
              style={{
                fontSize: '1.35rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '0.75rem',
                lineHeight: 1.3
              }}
            >
              Email Inquiry is Under Maintenance!
            </h3>

            <p style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              marginBottom: '1.65rem'
            }}>
              Sorry for the tiny detour 🙏✨ — our email dispatch is getting tuned up right now.
              Meanwhile, ping me directly on <strong style={{ color: '#16A34A' }}>WhatsApp</strong> for an instant reply! 💬⚡
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={handlePopupWhatsApp}
                className="btn btn-whatsapp"
                style={{ width: '100%', padding: '0.85rem 1.25rem', fontSize: '0.95rem' }}
              >
                <WhatsAppIcon size={18} />
                <span>Send Message via WhatsApp 💬</span>
              </button>

              <button
                type="button"
                onClick={() => setShowMaintenancePopup(false)}
                className="btn btn-ghost"
                style={{ width: '100%', fontSize: '0.875rem' }}
              >
                Got it, close 👋
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
