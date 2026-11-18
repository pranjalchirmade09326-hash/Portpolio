import React from 'react';

export default function Hero({ profile, stats }) {
  const getStatIcon = (index) => {
    switch (index) {
      case 0: return 'fas fa-code-branch';
      case 1: return 'fas fa-graduation-cap';
      case 2: return 'fas fa-microchip';
      case 3: return 'fas fa-brain';
      default: return 'fas fa-check-circle';
    }
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-container">
        {/* Availability Badge */}
        <div className="hero-badge-wrapper">
          <span className="pulse-indicator"></span>
          <span className="hero-status-pill">Available for Full-Time AI &amp; Software Developer Roles</span>
        </div>

        {/* Headings */}
        <div className="hero-headings">
          <p className="hero-subhead">
            {profile.role}
          </p>
          <h1 className="hero-title">
            Engineering Intelligent <span className="gradient-text">AI Systems</span> &amp;{' '}
            <span className="gradient-text-alt">Full-Stack Solutions</span>
          </h1>
        </div>

        {/* Quick Tech Highlights Chips */}
        <div className="hero-tech-chips">
          <span className="tech-chip"><i className="fas fa-brain"></i> AI Agents &amp; LLM</span>
          <span className="tech-chip"><i className="fab fa-python"></i> Python &amp; FastAPI</span>
          <span className="tech-chip"><i className="fab fa-react"></i> React / Next.js</span>
          <span className="tech-chip"><i className="fab fa-node-js"></i> Node / Express</span>
          <span className="tech-chip"><i className="fas fa-database"></i> PostgreSQL / Docker</span>
        </div>

        {/* Hero CTAs */}
        <div className="hero-cta-group">
          <a href="#projects" className="btn-cta btn-cta-primary">
            <span>Explore Projects</span>
            <i className="fas fa-arrow-down"></i>
          </a>
          <a 
            href={profile.resumePath} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-cta btn-cta-secondary" 
            title="Inspect Verified Resume Snapshot"
          >
            <i className="fas fa-file-pdf"></i>
            <span>View Resume</span>
          </a>
          <a 
            href={profile.linkedinUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-cta btn-cta-social" 
            title="Connect on LinkedIn"
          >
            <i className="fab fa-linkedin-in"></i>
            <span>LinkedIn</span>
          </a>
          <a 
            href={profile.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-cta btn-cta-social" 
            title="Explore GitHub Repositories"
          >
            <i className="fab fa-github"></i>
            <span>GitHub</span>
          </a>
        </div>

        {/* Quick Stats Grid */}
        <div className="hero-stats-grid">
          {stats.map((s, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-icon-wrapper">
                <i className={getStatIcon(index)}></i>
              </div>
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
