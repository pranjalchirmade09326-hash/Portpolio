import React from 'react';

export default function Experience({ experience }) {
  return (
    <section className="experience-section" id="experience">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">SPEAKING &amp; INDUSTRY IMPACT</span>
          <h2 className="section-title">Industry Experience &amp; Engagements</h2>
          <div className="title-underline"></div>
        </div>

        <div className="experience-timeline">
          <div className="timeline-item glass-card">
            <div className="timeline-meta">
              <span className="timeline-date">{experience.period}</span>
              <span className="timeline-badge">{experience.badge}</span>
              <span className="timeline-location"><i className="fas fa-globe"></i> {experience.mode}</span>
            </div>

            <div className="timeline-content">
              <div className="role-header">
                <h3 className="role-title">{experience.role}</h3>
                <h4 className="company-name">{experience.company}</h4>
                <p className="role-reporting"><i className="fas fa-user-tie"></i> {experience.reporting}</p>
              </div>

              <ul className="role-bullet-points">
                {experience.bullets.map((b, i) => (
                  <li key={i}>
                    <i className="fas fa-angle-right"></i>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="role-tech-tags">
                {experience.tags.map((tag, i) => (
                  <span className="tag" key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
