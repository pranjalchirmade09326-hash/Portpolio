import React, { useState } from 'react';

export default function Education({ education }) {
  const [selectedCert, setSelectedCert] = useState(null);

  const getEduIcon = (idx, item) => {
    if (item.degree?.includes('AI Tools') || item.institution?.toLowerCase().includes('be10x')) {
      return 'fas fa-robot';
    }
    if (idx === 0) return 'fas fa-graduation-cap';
    if (idx === 1) return 'fas fa-certificate';
    return 'fas fa-award';
  };

  const getBadgeClass = (idx, item) => {
    if (item.institution?.toLowerCase().includes('be10x')) return 'be10x-badge';
    if (idx === 1) return 'cdac-badge';
    return '';
  };

  const getIconClass = (idx, item) => {
    if (item.institution?.toLowerCase().includes('be10x')) return 'be10x-icon';
    if (idx === 1) return 'cdac-icon';
    return '';
  };

  return (
    <section className="education-section" id="education">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">ACADEMIC &amp; CERTIFICATIONS</span>
          <h2 className="section-title">Education &amp; Credentials</h2>
          <div className="title-underline"></div>
        </div>

        <div className="education-grid">
          {education.map((item, idx) => (
            <div className="edu-card glass-card" key={idx}>
              <div className={`edu-icon ${getIconClass(idx, item)}`}>
                <i className={getEduIcon(idx, item)}></i>
              </div>
              <div className="edu-content">
                <span className="edu-period">{item.period}</span>
                <h3 className="edu-degree">{item.degree}</h3>
                <h4 className="edu-major">{item.major}</h4>
                <p className="edu-institution">{item.institution}</p>
                <div className={`edu-grade-badge ${getBadgeClass(idx, item)}`}>
                  <i className="fas fa-award"></i> {item.grade}
                </div>
                <p className="edu-description">{item.description}</p>

                {item.certificateImage && (
                  <div className="cert-action-wrapper">
                    <button 
                      className="btn-view-cert"
                      onClick={() => setSelectedCert(item.certificateImage)}
                      title="View Verified Certificate"
                      type="button"
                    >
                      <i className="fas fa-eye"></i> View Certificate
                    </button>
                    <a 
                      href={item.certificateImage} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-cert-ext"
                      title="Open full size in new tab"
                    >
                      <i className="fas fa-external-link-alt"></i>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Modal Lightbox */}
      {selectedCert && (
        <div className="cert-modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <h4>Verified Credential · be10X</h4>
              <button 
                className="cert-modal-close" 
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="cert-modal-body">
              <img src={selectedCert} alt="Certificate Preview" className="cert-modal-img" />
            </div>
            <div className="cert-modal-footer">
              <a href={selectedCert} target="_blank" rel="noopener noreferrer" className="btn-cta btn-cta-secondary">
                <i className="fas fa-external-link-alt"></i> Open Full Size
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
