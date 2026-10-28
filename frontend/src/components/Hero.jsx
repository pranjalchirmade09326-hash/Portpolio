import React from 'react';

export default function Hero({ profile, stats }) {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-container">
        <div className="hero-badge-wrapper">
          <span className="pulse-indicator"></span>
          <span className="hero-status-pill">Available for Full-Time Software Developer Roles</span>
        </div>

        <div className="hero-headings">
          <h2 className="hero-subhead">{profile.role}</h2>
          <h1 className="hero-title">
            I ENGINEER SCALABLE FULL-STACK &amp; AI PLATFORMS. JOIN ME IN SOLVING HIGH-IMPACT REAL-WORLD PROBLEMS.
          </h1>
          <p className="hero-description">
            <strong>Pranjal</strong> is a dedicated Full-Stack Software Developer &amp; AI/ML Intern at KinGuard (Good Health 24/7) with a Bachelor of Engineering in Computer Science (<strong>8.90 / 10 CGPA</strong>, First Class with Distinction) and a PG Diploma in Mobile Computing from <strong>CDAC</strong>. Specializing in high-performance web systems, decoupled React architectures, secure JWT authentication, and resilient relational database management.
          </p>
        </div>

        <div className="hero-cta-group">
          <a href="#story" className="btn-dive-deeper">
            <span>Dive Deeper</span>
            <i className="fas fa-arrow-down"></i>
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-linkedin" title="Connect on LinkedIn">
            <i className="fab fa-linkedin-in"></i>
            <span>LinkedIn</span>
          </a>
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-github" title="View GitHub Repositories">
            <i className="fab fa-github"></i>
            <span>GitHub</span>
          </a>
          <a href={profile.resumePath} target="_blank" rel="noopener noreferrer" className="btn-secondary" title="View Verified Resume">
            <i className="fas fa-file-alt"></i>
            <span>Resume</span>
          </a>
        </div>

        {/* Quick Stats Strip */}
        <div className="hero-stats-grid">
          {stats.map((s, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
