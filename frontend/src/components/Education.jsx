import React from 'react';

export default function Education({ education }) {
  return (
    <section className="section-block" id="education">
      <div className="section-header-row">
        <div>
          <div className="section-eyebrow">
            <i className="fas fa-graduation-cap"></i>
            <span>EDUCATION &amp; CERTIFICATIONS</span>
          </div>
          <h2 className="section-heading">Academic foundation</h2>
        </div>
      </div>

      <div className="edu-grid">
        {education.map((edu, index) => (
          <div className="edu-card" key={index}>
            <div className="edu-period">{edu.period}</div>
            <h3 className="edu-degree">{edu.degree}</h3>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              {edu.major}
            </div>
            <div className="edu-inst">{edu.institution}</div>
            <div className="edu-grade">
              {edu.grade} · {edu.gradeLabel}
            </div>
            <p className="bento-desc" style={{ fontSize: '0.82rem', marginTop: '4px' }}>
              {edu.description}
            </p>
            {edu.certificateImage && (
              <a
                href={edu.certificateImage}
                target="_blank"
                rel="noopener noreferrer"
                className="link-action"
                style={{ marginTop: '6px', fontSize: '0.8rem' }}
              >
                <span>View certificate</span>
                <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: '0.7rem' }}></i>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
