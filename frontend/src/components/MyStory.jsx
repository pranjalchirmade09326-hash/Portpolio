import React from 'react';

export default function MyStory({ profile }) {
  return (
    <section className="story-section" id="story">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">MY STORY</span>
          <h2 className="section-title">A Journey of Engineering, Resilience &amp; Purpose</h2>
          <div className="title-underline"></div>
        </div>

        <div className="story-grid">
          <div className="story-narrative">
            <p className="story-lead">
              Engineering software that brings clarity, efficiency, and real utility to users is at the core of everything I build.
            </p>
            <p>
              My journey in software engineering began with deep curiosity about how distributed web systems connect communities, streamline commerce, and transform healthcare. Through rigorous computer science training at <strong>North Maharashtra University (8.90 CGPA)</strong> and specialized advanced computing at <strong>CDAC</strong>, I gained hands-on command over robust application architectures, object-oriented design, and end-to-end full-stack development.
            </p>
            <p>
              From building full-scale, decoupled <strong>MERN and Java systems</strong> with role-based access control, secure JWT pipelines, and ACID-compliant relational schemas to contributing as an <strong>AI/ML Software Engineer Intern</strong> at KinGuard (Good Health 24/7) developing accessible digital health technologies, I treat every codebase as an opportunity to build scalable, clean, and user-centric software.
            </p>

            <div className="story-highlights">
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-code"></i></div>
                <div className="highlight-info">
                  <h4>Clean &amp; Modular Architecture</h4>
                  <p>Decoupled frontend &amp; backend services with maintainable, testable code.</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-shield-alt"></i></div>
                <div className="highlight-info">
                  <h4>Security &amp; Authentication</h4>
                  <p>JWT tokens, role-based access control (RBAC), and bcrypt hashing protocols.</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-heartbeat"></i></div>
                <div className="highlight-info">
                  <h4>Healthcare &amp; AI Innovation</h4>
                  <p>Applying intelligent models to early disease risk prediction and preventive care.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="story-card-wrapper">
            <div className="profile-card glass-card">
              <div className="profile-header">
                <div className="avatar-circle avatar-image-circle">
                  <img 
                    src="/assets/developer-avatar.svg" 
                    alt="Pranjal Chirmade" 
                    className="avatar-profile-img" 
                  />
                  <span className="avatar-live-status" title="Available for Roles"></span>
                </div>
                <div className="profile-meta">
                  <h3 className="profile-name">{profile.name}</h3>
                  <span className="profile-role">Software Developer</span>
                  <span className="profile-location"><i className="fas fa-map-marker-alt"></i> {profile.location}</span>
                </div>
              </div>

              <div className="profile-divider"></div>

              <div className="profile-details-list">
                <div className="detail-row">
                  <span className="detail-label"><i className="fas fa-envelope"></i> Email</span>
                  <a href={`mailto:${profile.email}`} className="detail-value">{profile.email}</a>
                </div>
                <div className="detail-row">
                  <span className="detail-label"><i className="fas fa-phone"></i> Phone</span>
                  <a href={`tel:${profile.phone}`} className="detail-value">{profile.phone}</a>
                </div>
                <div className="detail-row">
                  <span className="detail-label"><i className="fab fa-linkedin-in"></i> LinkedIn</span>
                  <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="detail-value social-link-glow">
                    linkedin.com/in/pranjal-chirmade/ <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
                <div className="detail-row">
                  <span className="detail-label"><i className="fab fa-github"></i> GitHub</span>
                  <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="detail-value social-link-glow">
                    @pranjalchirmade09326-hash <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
                <div className="detail-row">
                  <span className="detail-label"><i className="fas fa-language"></i> Languages</span>
                  <span className="detail-value">{profile.languages}</span>
                </div>
              </div>

              <div className="resume-preview-container">
                <div className="resume-badge">
                  <i className="fas fa-check-circle"></i> Verified Resume Available
                </div>
                <a href={profile.resumePath} target="_blank" rel="noopener noreferrer" className="btn-resume-preview">
                  <i className="fas fa-expand"></i> Inspect Resume Snapshot
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
