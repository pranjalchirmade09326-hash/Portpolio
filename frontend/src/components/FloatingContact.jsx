'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function FloatingContact({ profile }) {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (widgetRef.current && !widgetRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToContactForm = () => {
    setIsOpen(false);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = contactSection.querySelector('input[name="name"], input#name');
        if (input) input.focus();
      }, 600);
    }
  };

  const cleanPhone = (profile?.phone || '').replace(/[^0-9]/g, '');

  return (
    <div className="floating-contact-widget" ref={widgetRef} aria-label="Quick Contact">
      {isOpen && (
        <div className="floating-contact-card" role="dialog" aria-modal="true">
          <div className="floating-contact-header">
            <div className="floating-contact-profile">
              <div className="floating-avatar-badge">
                <span>PC</span>
                <span className="online-indicator" title="Available now"></span>
              </div>
              <div>
                <h4 className="floating-title">Let's Connect!</h4>
                <p className="floating-subtitle">Typically replies within a few hours</p>
              </div>
            </div>
            <button 
              className="floating-close-btn" 
              onClick={() => setIsOpen(false)}
              aria-label="Close contact widget"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="floating-contact-body">
            <p className="floating-message-lead">
              Have an opportunity, project, or question? Reach out directly via:
            </p>

            <div className="floating-actions-list">
              <a 
                href={`https://wa.me/${cleanPhone}?text=Hi%20Pranjal,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`}
                target="_blank" 
                rel="noopener noreferrer" 
                className="floating-action-item whatsapp-action"
                title="Chat on WhatsApp"
              >
                <div className="action-icon whatsapp-icon">
                  <i className="fab fa-whatsapp"></i>
                </div>
                <div className="action-details">
                  <span className="action-label">WhatsApp Chat</span>
                  <span className="action-value">+91 9270756299</span>
                </div>
                <i className="fas fa-arrow-right action-arrow"></i>
              </a>

              <a 
                href={`mailto:${profile?.email}?subject=Opportunity%20via%20Portfolio`}
                className="floating-action-item email-action"
                title="Send an Email"
              >
                <div className="action-icon email-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="action-details">
                  <span className="action-label">Direct Email</span>
                  <span className="action-value">{profile?.email}</span>
                </div>
                <i className="fas fa-arrow-right action-arrow"></i>
              </a>

              <a 
                href={`tel:${profile?.phone}`}
                className="floating-action-item call-action"
                title="Direct Phone Call"
              >
                <div className="action-icon call-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div className="action-details">
                  <span className="action-label">Direct Call</span>
                  <span className="action-value">{profile?.phone}</span>
                </div>
                <i className="fas fa-arrow-right action-arrow"></i>
              </a>

              <a 
                href={profile?.linkedinUrl}
                target="_blank" 
                rel="noopener noreferrer" 
                className="floating-action-item linkedin-action"
                title="Connect on LinkedIn"
              >
                <div className="action-icon linkedin-icon">
                  <i className="fab fa-linkedin-in"></i>
                </div>
                <div className="action-details">
                  <span className="action-label">LinkedIn</span>
                  <span className="action-value">in/pranjal-chirmade</span>
                </div>
                <i className="fas fa-arrow-right action-arrow"></i>
              </a>
            </div>

            <button 
              className="floating-form-jump-btn"
              onClick={scrollToContactForm}
            >
              <i className="fas fa-paper-plane"></i>
              <span>Send Message via Form</span>
            </button>
          </div>
        </div>
      )}

      <button 
        className={`floating-contact-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle contact options"
        title={isOpen ? "Close Contact Menu" : "Contact Pranjal"}
      >
        <span className="floating-trigger-pulse"></span>
        <span className="floating-trigger-icon">
          {isOpen ? (
            <i className="fas fa-times"></i>
          ) : (
            <i className="fas fa-comment-dots"></i>
          )}
        </span>
        {!isOpen && (
          <span className="floating-trigger-badge">
            <span className="pulse-dot"></span>
            Let's Talk
          </span>
        )}
      </button>
    </div>
  );
}

