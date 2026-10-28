import React from 'react';

export default function Education({ education }) {
  return (
    <section className="education-section" id="education">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">ACADEMIC BACKGROUND</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
          <div className="title-underline"></div>
        </div>

        <div className="education-grid">
          {education.map((item, idx) => (
            <div className="edu-card glass-card" key={idx}>
              <div className={`edu-icon ${idx === 1 ? 'cdac-icon' : ''}`}>
                <i className={idx === 0 ? "fas fa-graduation-cap" : "fas fa-certificate"}></i>
              </div>
              <div className="edu-content">
                <span className="edu-period">{item.period}</span>
                <h3 className="edu-degree">{item.degree}</h3>
                <h4 className="edu-major">{item.major}</h4>
                <p className="edu-institution">{item.institution}</p>
                <div className={`edu-grade-badge ${idx === 1 ? 'cdac-badge' : ''}`}>
                  <i className="fas fa-award"></i> {item.grade}
                </div>
                <p className="edu-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
