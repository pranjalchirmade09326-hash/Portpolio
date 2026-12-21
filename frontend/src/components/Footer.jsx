import React from 'react';

export default function Footer({ profile }) {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>

        <div className="footer-socials">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-footer-btn"
            title="GitHub"
            aria-label="GitHub"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-footer-btn"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="social-footer-btn"
            title="Email"
            aria-label="Email"
          >
            <i className="fas fa-envelope"></i>
          </a>
          <a
            href="#hero"
            className="social-footer-btn"
            title="Back to top"
            aria-label="Back to top"
          >
            <i className="fas fa-arrow-up"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
