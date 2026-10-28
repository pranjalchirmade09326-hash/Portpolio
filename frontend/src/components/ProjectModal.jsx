import React from 'react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-backdrop active" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-dialog glass-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <i className="fas fa-times"></i>
        </button>

        <div className="modal-content">
          <h3>{project.title}</h3>
          <p className="modal-subtitle">{project.tagline}</p>
          <p>{project.description}</p>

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
              <i className="fab fa-github"></i>
              <span>View Source on GitHub</span>
            </a>
            <button className="btn-secondary" onClick={onClose}>
              <span>Close Details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
