import React, { useState, useEffect } from 'react';

export default function Navbar({ profile, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#hero" className="brand-logo">
          <span className="brand-badge">PC</span>
          <span className="brand-text">PRANJAL <span>CHIRMADE</span></span>
        </a>

        <nav className={`nav-links ${mobileOpen ? 'active' : ''}`} id="navLinks">
          <a href="#hero" className="nav-item" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#story" className="nav-item" onClick={() => setMobileOpen(false)}>My Story</a>
          <a href="#experience" className="nav-item" onClick={() => setMobileOpen(false)}>Experience</a>
          <a href="#projects" className="nav-item" onClick={() => setMobileOpen(false)}>Projects</a>
          <a href="#skills" className="nav-item" onClick={() => setMobileOpen(false)}>Skills</a>
          <a href="#terminal" className="nav-item" onClick={() => setMobileOpen(false)}>Terminal</a>
          <a href="#education" className="nav-item" onClick={() => setMobileOpen(false)}>Education</a>
          <a href="#contact" className="nav-item" onClick={() => setMobileOpen(false)}>Contact</a>
        </nav>

        <div className="nav-actions">
          <button 
            className="btn-theme-toggle" 
            onClick={toggleTheme} 
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle color theme"
          >
            <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
          </button>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="nav-icon-link nav-linkedin" title="LinkedIn Profile">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="nav-icon-link nav-github" title="GitHub Profile">
            <i className="fab fa-github"></i>
          </a>
          <a href={`mailto:${profile.email}`} className="btn-nav-cta">
            <span>Let's Connect</span>
            <i className="fas fa-arrow-right"></i>
          </a>
          <button 
            className={`mobile-toggle ${mobileOpen ? 'active' : ''}`} 
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
