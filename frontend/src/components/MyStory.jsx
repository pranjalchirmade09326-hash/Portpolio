import React from 'react';

export default function MyStory({ profile }) {
  return (
    <section className="section-block" id="story">
      <div className="section-header-row">
        <div>
          <div className="section-eyebrow">
            <i className="fas fa-user"></i>
            <span>ABOUT</span>
          </div>
          <h2 className="section-heading">Engineering with clarity &amp; purpose</h2>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-prose">
          <p>
            My journey in software engineering began with deep curiosity about how distributed web systems
            connect communities, streamline workflows, and transform healthcare. Through computer science
            training at <strong>North Maharashtra University (8.90 CGPA)</strong> and specialized advanced
            computing at <strong>C-DAC</strong>, I built a strong foundation in system architecture,
            object-oriented design, and end-to-end full-stack engineering.
          </p>
          <p>
            From building decoupled <strong>React, Node.js, and Java</strong> systems with role-based access
            control and ACID-compliant relational schemas to contributing as an{' '}
            <strong>AI Developer</strong> at <strong>Good Health 24/7</strong>, I focus on
            shipping reliable, maintainable, and user-centric software.
          </p>
        </div>

        <aside className="profile-summary-card">
          <div className="profile-mini-head">
            <img
              src="/assets/developer-avatar.svg"
              alt={profile.name}
              className="profile-mini-avatar"
            />
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '1.05rem' }}>
                {profile.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {profile.role}
              </div>
            </div>
          </div>

          <div className="profile-kv">
            <div className="profile-kv-row">
              <span className="profile-kv-label">LOCATION</span>
              <span className="profile-kv-val">{profile.location}</span>
            </div>
            <div className="profile-kv-row">
              <span className="profile-kv-label">EMAIL</span>
              <a href={`mailto:${profile.email}`} className="profile-kv-val" style={{ color: 'var(--accent)' }}>
                {profile.email}
              </a>
            </div>
            <div className="profile-kv-row">
              <span className="profile-kv-label">LANGUAGES</span>
              <span className="profile-kv-val">{profile.languages}</span>
            </div>
            <div className="profile-kv-row">
              <span className="profile-kv-label">GITHUB</span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-kv-val"
                style={{ color: 'var(--accent)' }}
              >
                @pranjalchirmade09326-hash
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
