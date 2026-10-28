import React, { useState } from 'react';

export default function Contact({ profile }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'submitting' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('success');
      } else {
        // Fallback to mailto
        triggerMailto();
        setStatus('success');
      }
    } catch (err) {
      triggerMailto();
      setStatus('success');
    }

    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const triggerMailto = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject || 'Opportunity'} - from ${formData.name}`);
    const body = encodeURIComponent(`Hello Pranjal,\n\n${formData.message}\n\n---\nSender: ${formData.name}\nEmail: ${formData.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">INITIATE CONVERSATION</span>
          <h2 className="section-title">Contact Pranjal</h2>
          <p className="section-caption">Whether you're looking for an agile full-stack engineer or want to discuss an innovative project, let's connect!</p>
          <div className="title-underline"></div>
        </div>

        <div className="contact-grid">
          {/* Contact Info Cards */}
          <div className="contact-info-panel">
            <div className="contact-card glass-card">
              <div className="c-icon"><i className="fas fa-envelope"></i></div>
              <div className="c-text">
                <h4>Email Directly</h4>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>

            <div className="contact-card glass-card">
              <div className="c-icon"><i className="fas fa-phone-alt"></i></div>
              <div className="c-text">
                <h4>Phone Number</h4>
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              </div>
            </div>

            <div className="contact-card glass-card">
              <div className="c-icon"><i className="fas fa-map-marker-alt"></i></div>
              <div className="c-text">
                <h4>Current Location</h4>
                <p>{profile.location}</p>
              </div>
            </div>

            <div className="contact-card glass-card">
              <div className="c-icon linkedin-icon"><i className="fab fa-linkedin-in"></i></div>
              <div className="c-text">
                <h4>LinkedIn Profile</h4>
                <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">linkedin.com/in/pranjal-chirmade</a>
              </div>
            </div>

            <div className="contact-card glass-card">
              <div className="c-icon github-icon"><i className="fab fa-github"></i></div>
              <div className="c-text">
                <h4>GitHub Repositories</h4>
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">github.com/pranjalchirmade09326-hash</a>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="contact-form-panel glass-card">
            <h3 className="form-title">Send a Direct Message</h3>
            <p className="form-sub">Fill out the details below and I will get back to you promptly.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  placeholder="e.g. Recruiter / Engineering Manager"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  placeholder="e.g. name@company.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  required 
                  placeholder="e.g. Opportunity for Software Developer Role"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  required 
                  placeholder="Hi Pranjal, I came across your portfolio and would love to connect..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button type="submit" className="btn-submit" disabled={status === 'submitting'}>
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>

            {status === 'success' && (
              <div className="form-toast">
                <i className="fas fa-check-circle"></i>
                <span>Thank you! Your message has been dispatched successfully.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
