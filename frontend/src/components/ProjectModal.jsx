'use client';

import React, { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="project-modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          <div>
            <span className="status-badge active" style={{ marginBottom: '10px' }}>
              {project.type}
            </span>
            <h2 className="project-title-serif" style={{ marginTop: '8px' }}>
              {project.title}
            </h2>
            <p className="project-highlight-lead" style={{ marginBottom: 0 }}>
              {project.tagline}
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <p className="project-desc-text">{project.description}</p>

        {project.features?.length > 0 && (
          <div style={{ marginBottom: '18px' }}>
            <div className="skill-group-title" style={{ marginBottom: '8px' }}>
              <i className="fas fa-bolt"></i>
              <span>Key Features</span>
            </div>
            <ul className="timeline-bullets" style={{ marginBottom: 0 }}>
              {project.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        )}

        {project.architecture?.length > 0 && (
          <div style={{ marginBottom: '18px' }}>
            <div className="skill-group-title" style={{ marginBottom: '8px' }}>
              <i className="fas fa-sitemap"></i>
              <span>System Architecture</span>
            </div>
            <ul className="timeline-bullets" style={{ marginBottom: 0 }}>
              {project.architecture.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="tech-pill-row" style={{ marginBottom: '18px' }}>
          {project.techStack?.map((tech, i) => (
            <span className="tech-pill" key={i}>
              {tech}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-pill"
            >
              <i className="fab fa-github"></i>
              <span>View Repository</span>
            </a>
          )}
          <button type="button" className="btn-outline-pill" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
