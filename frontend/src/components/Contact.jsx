'use client';

import React, { useState } from 'react';

export default function Contact({ profile }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'submitting' | 'success' | 'error'

  const triggerMailto = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject || 'Opportunity'} - from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hello Pranjal,\n\n${formData.message}\n\n---\nSender: ${formData.name}\nEmail: ${formData.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const emailPromise = fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `[Portfolio Direct Message] ${formData.subject || 'Opportunity'} - from ${formData.name}`,
          message: formData.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      }).catch(() => {});

      const res = await emailPromise;
      const data = await res.json().catch(() => ({}));

      if (res.ok || data.success === 'true' || data.success === true) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        triggerMailto();
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch {
      triggerMailto();
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <section className="section-block" id="contact">
      <div className="section-header-row">
        <div>
          <div className="section-eyebrow">
            <i className="fas fa-paper-plane"></i>
            <span>CONTACT</span>
          </div>
          <h2 className="section-heading">Get in touch</h2>
          <p className="section-lead">
            Open to full-time AI, backend, and full-stack software engineering roles.
          </p>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-info-list">
          <div className="contact-card-item">
            <div className="contact-card-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div>
              <div className="profile-kv-label">EMAIL</div>
              <a href={`mailto:${profile.email}`} style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                {profile.email}
              </a>
            </div>
          </div>

          <div className="contact-card-item">
            <div className="contact-card-icon">
              <i className="fas fa-phone"></i>
            </div>
            <div>
              <div className="profile-kv-label">PHONE</div>
              <a href={`tel:${profile.phone}`} style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                {profile.phone}
              </a>
            </div>
          </div>

          <div className="contact-card-item">
            <div className="contact-card-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div>
              <div className="profile-kv-label">LOCATION</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{profile.location}</div>
            </div>
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="contact-name">
              NAME
            </label>
            <input
              id="contact-name"
              type="text"
              className="form-input"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-email">
              EMAIL
            </label>
            <input
              id="contact-email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-subject">
              SUBJECT
            </label>
            <input
              id="contact-subject"
              type="text"
              className="form-input"
              placeholder="Role / Project inquiry"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-message">
              MESSAGE
            </label>
            <textarea
              id="contact-message"
              className="form-textarea"
              placeholder="Tell me about the role or project..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn-primary-pill"
            disabled={status === 'submitting'}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <span>{status === 'submitting' ? 'Sending...' : 'Send message'}</span>
            <i className="fas fa-arrow-right" style={{ fontSize: '0.78rem' }}></i>
          </button>

          {status === 'success' && (
            <div className="form-status success">
              Message sent! Thank you for reaching out.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
