import React from 'react';

export default function Footer({ profile }) {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="f-logo">PC</span>
            <h3>PRANJAL CHIRMADE</h3>
            <p>Full-Stack Software Developer &middot; AI Solutions &middot; Pune, India</p>
          </div>
          <div className="footer-socials">
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="social-footer-btn linkedin-footer" title="LinkedIn Profile">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="social-footer-btn github-footer" title="GitHub Repositories">
              <i className="fab fa-github"></i>
            </a>
            <a href={`mailto:${profile.email}`} className="social-footer-btn" title="Email">
              <i className="fas fa-envelope"></i>
            </a>
            <a href={`tel:${profile.phone}`} className="social-footer-btn" title="Call">
              <i className="fas fa-phone"></i>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Pranjal Chirmade. All rights reserved. Designed &amp; Engineered with React.js &amp; Modern UI.</p>
          <a href="#hero" className="back-to-top" title="Back to top">
            <span>Back to Top</span>
            <i className="fas fa-arrow-up"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
