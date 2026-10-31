import React from 'react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const isPrivate = project.visibility === 'private';

  return (
    <div className="modal-backdrop active" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-dialog glass-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <i className="fas fa-times"></i>
        </button>

        <div className="modal-content">
          <div className="modal-header-meta">
            <span className="project-type-tag">{project.type}</span>
            {isPrivate ? (
              <span className="project-visibility-badge private" style={{ marginLeft: '10px' }}>
                <i className="fas fa-lock"></i> Private Repository
              </span>
            ) : (
              <span className="project-visibility-badge public" style={{ marginLeft: '10px' }}>
                <i className="fas fa-globe"></i> Open Source
              </span>
            )}
          </div>

          <h3>{project.title}</h3>
          <p className="modal-subtitle">{project.tagline}</p>
          <p>{project.description}</p>

          {isPrivate && (
            <div className="modal-private-notice">
              <i className="fas fa-shield-alt"></i>
              <div>
                <strong>Private Enterprise / Internship Repository:</strong>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem' }}>
                  This repository contains proprietary production architecture and IP. Verified recruiters, collaborators, and engineering leads can request codebase access or a walkthrough session.
                </p>
              </div>
            </div>
          )}

          <h4 className="modal-section-title">
            <i className="fas fa-layer-group"></i> Architecture &amp; Engineering Highlights
          </h4>
          <ul className="modal-list">
            {project.architecture.map((item, idx) => (
              <li key={idx}>
                <i className="fas fa-check-circle"></i>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h4 className="modal-section-title">
            <i className="fas fa-microchip"></i> Technology Stack
          </h4>
          <div className="project-tech-pills" style={{ marginBottom: '1.5rem' }}>
            {project.techStack.map((tech, idx) => (
              <span key={idx}>{tech}</span>
            ))}
          </div>

          <div className="modal-actions">
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary"
            >
              <i className={isPrivate ? "fas fa-lock" : "fab fa-github"}></i>
              <span>{isPrivate ? "Inspect on GitHub (Private)" : "View Source on GitHub"}</span>
            </a>
            {isPrivate && (
              <a 
                href={`mailto:pranjalchirmade09326@gmail.com?subject=Code%20Access%20Request:%20${encodeURIComponent(project.title)}`}
                className="btn-secondary"
                style={{ background: 'rgba(245, 158, 11, 0.15)', borderColor: 'rgba(245, 158, 11, 0.3)', color: '#fbbf24' }}
              >
                <i className="fas fa-paper-plane"></i>
                <span>Request Code Access</span>
              </a>
            )}
            <button className="btn-secondary" onClick={onClose}>
              <span>Close Details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
