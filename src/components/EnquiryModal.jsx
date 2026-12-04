import React, { useState, useEffect, useRef } from 'react';
import { X, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SERVICE_OPTIONS = [
  "Graphic Design & Creative Solutions",
  "Website Design & Development",
  "Social Media Management & Growth Support"
];

const BUDGET_OPTIONS = [
  "Under ₹500",
  "₹500–₹1,500",
  "₹1,500–₹3,000",
  "₹3,000–₹5,000",
  "Above ₹5,000",
  "Not sure yet"
];

const TIMELINE_OPTIONS = [
  "Urgent (Within 2–3 days)",
  "Within 1 week",
  "1–2 weeks",
  "2–4 weeks",
  "Flexible / Not urgent"
];

export default function EnquiryModal({ isOpen, onClose, initialService }) {
  const { contact } = portfolioData;
  const modalRef = useRef(null);
  const firstInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialService || SERVICE_OPTIONS[0],
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    description: ''
  });

  const [status, setStatus] = useState({ state: 'idle', message: '' });

  // Update initial service when passed
  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  // Focus trap & Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Autofocus
    setTimeout(() => {
      if (firstInputRef.current) firstInputRef.current.focus();
    }, 100);

    // Prevent background scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.description.trim()) {
      setStatus({ state: 'error', message: 'Please complete all required fields.' });
      return;
    }

    const emailSubject = `Freelance Project Enquiry: ${formData.service} (${formData.name})`;
    const emailBody = [
      `Hello,`,
      ``,
      `I would like to inquire about your freelance digital services. Here are my project details:`,
      ``,
      `--- CLIENT DETAILS ---`,
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      ``,
      `--- PROJECT SCOPE ---`,
      `Service Required: ${formData.service}`,
      `Estimated Budget: ${formData.budget}`,
      `Preferred Timeline: ${formData.timeline}`,
      ``,
      `--- PROJECT DESCRIPTION ---`,
      `${formData.description}`,
      ``,
      `Looking forward to your response!`
    ].join('\n');

    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    setStatus({ state: 'success', message: 'Opening your default email client to send this enquiry...' });

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setTimeout(() => {
        setStatus({ state: 'idle', message: '' });
        onClose();
      }, 1500);
    }, 600);
  };

  return (
    <div
      className="enquiry-modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: '1.25rem',
        animation: 'fadeInUp 0.25s ease-out'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        ref={modalRef}
        className="card"
        style={{
          width: '100%',
          maxWidth: '620px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-card-hover)',
          padding: '2.25rem 2rem',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
          className="btn-icon"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            width: '2.25rem',
            height: '2.25rem'
          }}
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div style={{ marginBottom: '1.75rem', paddingRight: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent)', fontWeight: 600, fontSize: '0.8125rem', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>
            <Sparkles size={14} />
            <span>BUDGET-FRIENDLY FREELANCE SERVICES</span>
          </div>
          <h3 id="enquiry-modal-title" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
            Request a Free Project Quotation
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Share your project details below to receive a transparent quotation tailored to your requirements and budget.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Name & Email Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label
                htmlFor="enquiry-name"
                style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
              >
                Your Name *
              </label>
              <input
                ref={firstInputRef}
                id="enquiry-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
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
                htmlFor="enquiry-email"
                style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
              >
                Email Address *
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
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
          </div>

          {/* Service Required */}
          <div>
            <label
              htmlFor="enquiry-service"
              style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
            >
              Service Category *
            </label>
            <select
              id="enquiry-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontSize: '0.9375rem',
                outline: 'none'
              }}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Budget & Timeline Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label
                htmlFor="enquiry-budget"
                style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
              >
                Approximate Budget
              </label>
              <select
                id="enquiry-budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9375rem',
                  outline: 'none'
                }}
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-timeline"
                style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
              >
                Preferred Timeline
              </label>
              <select
                id="enquiry-timeline"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9375rem',
                  outline: 'none'
                }}
              >
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Description */}
          <div>
            <label
              htmlFor="enquiry-description"
              style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}
            >
              Project Details & Requirements *
            </label>
            <textarea
              id="enquiry-description"
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell me about what you need (e.g. number of creatives, landing page pages, brand ideas, references)..."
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
                fontFamily: 'inherit'
              }}
            />
          </div>

          {/* Status Message */}
          {status.message && (
            <div style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              backgroundColor: status.state === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
              color: status.state === 'error' ? '#EF4444' : '#10B981',
              border: `1px solid ${status.state === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`
            }}>
              {status.message}
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 1, padding: '0.85rem' }}
            >
              <Send size={16} />
              <span>Submit Project Enquiry</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              style={{ padding: '0.85rem 1.25rem' }}
            >
              Cancel
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)', justifyContent: 'center', marginTop: '0.25rem' }}>
            <ShieldCheck size={14} style={{ color: 'var(--accent)' }} />
            <span>Direct communication • No automated spam • Transparent quotation</span>
          </div>

        </form>
      </div>
    </div>
  );
}
