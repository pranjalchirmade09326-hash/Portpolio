'use client';

import React, { useState } from 'react';
import ProjectModal from './ProjectModal';

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const featuredProject = projects[0];
  const remainingProjects = projects.slice(1);

  const filteredProjects = remainingProjects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'aiml') return p.category === 'aiml';
    if (filter === 'fullstack') return p.category === 'fullstack' || p.category === 'systems';
    if (filter === 'mobile') {
      return (
        p.category === 'mobile' ||
        p.techStack?.some((t) => t.includes('Native') || t.includes('Kotlin') || t.includes('Expo'))
      );
    }
    return true;
  });

  return (
    <section className="section-block" id="projects">
      <div className="section-header-row">
        <div>
          <div className="section-eyebrow">
            <i className="fas fa-folder-open"></i>
            <span>SELECTED WORK</span>
          </div>
          <h2 className="section-heading">Featured projects &amp; systems</h2>
          <p className="section-lead">
            Production repositories, healthcare platforms, and full-stack applications engineered for reliability.
          </p>
        </div>
      </div>

      {featuredProject && (
        <div className="featured-project-card">
          <div className="featured-visual">
            <div className="featured-visual-top">
              <span>{featuredProject.type}</span>
              <span className="status-badge active">Featured</span>
            </div>
            <ul className="featured-visual-bullets">
              {featuredProject.features.slice(0, 4).map((feat, i) => (
                <li key={i}>
                  <i className="fas fa-check-circle"></i>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <div className="featured-visual-top">
              <span>HL7 FHIR R4 · WebRTC · FastMCP</span>
              <span>Next.js 16 + FastAPI</span>
            </div>
          </div>

          <div className="featured-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="status-badge active">Active development</span>
              <span className="status-badge">
                {featuredProject.visibility === 'private' ? 'Private repo' : 'Public repo'}
              </span>
            </div>

            <h3 className="project-title-serif">{featuredProject.title}</h3>
            <p className="project-highlight-lead">{featuredProject.tagline}</p>
            <p className="project-desc-text">{featuredProject.description}</p>

            <div className="tech-pill-row">
              {featuredProject.techStack.slice(0, 7).map((tech, i) => (
                <span className="tech-pill" key={i}>
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="link-action"
                onClick={() => setActiveProject(featuredProject)}
              >
                <span>View case study</span>
                <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: '0.75rem' }}></i>
              </button>
              {featuredProject.githubUrl && (
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-link"
                  style={{ padding: '4px 8px' }}
                >
                  <i className="fab fa-github"></i>
                  <span>Source</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="project-filters">
        <button
          type="button"
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({remainingProjects.length})
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'aiml' ? 'active' : ''}`}
          onClick={() => setFilter('aiml')}
        >
          AI &amp; Healthcare
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`}
          onClick={() => setFilter('fullstack')}
        >
          Full-Stack &amp; Systems
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
          onClick={() => setFilter('mobile')}
        >
          Mobile Apps
        </button>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <div>
              <div className="project-card-top">
                <span className="status-badge">{project.type}</span>
                <span className="status-badge">
                  {project.visibility === 'private' ? 'Private' : 'Public'}
                </span>
              </div>

              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-highlight-lead" style={{ fontSize: '0.84rem' }}>
                {project.tagline}
              </p>
              <p className="project-desc-text" style={{ fontSize: '0.86rem' }}>
                {project.description}
              </p>

              <div className="tech-pill-row">
                {project.techStack.slice(0, 5).map((tech, i) => (
                  <span className="tech-pill" key={i}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-card-actions">
              <button
                type="button"
                className="link-action"
                onClick={() => setActiveProject(project)}
              >
                <span>Architecture &amp; details</span>
                <i className="fas fa-arrow-right" style={{ fontSize: '0.72rem' }}></i>
              </button>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-link"
                  style={{ padding: '4px 6px', fontSize: '0.8rem' }}
                >
                  <i className="fab fa-github"></i>
                  <span>Repo</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}
