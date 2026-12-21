import React from 'react';

export default function Experience({ experience }) {
  return (
    <section className="section-block" id="experience">
      <div className="section-header-row">
        <div>
          <div className="section-eyebrow">
            <i className="fas fa-briefcase"></i>
            <span>EXPERIENCE</span>
          </div>
          <h2 className="section-heading">Where I&apos;ve worked</h2>
        </div>
      </div>

      <div className="timeline-card">
        <div className="timeline-head">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
              <h3 className="timeline-role">{experience.role}</h3>
              <span className="status-badge active">{experience.badge}</span>
            </div>
            <div className="timeline-company">{experience.company}</div>
          </div>
          <div className="timeline-meta">
            <div>{experience.period}</div>
            <div>{experience.mode} · {experience.reporting}</div>
          </div>
        </div>

        <ul className="timeline-bullets">
          {experience.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        <div className="tech-pill-row" style={{ marginBottom: 0 }}>
          {experience.tags.map((tag, i) => (
            <span className="tech-pill" key={i}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
