import React, { useState } from 'react';
import ProjectModal from './ProjectModal';

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const filterCounts = {
    all: projects.length,
    aiml: projects.filter(p => p.category === 'aiml' || p.tags?.includes('aiml')).length,
    fullstack: projects.filter(p => p.category === 'fullstack' || p.category === 'systems').length,
    mobile: projects.filter(p => p.category === 'mobile' || p.techStack?.some(t => t.includes('Native') || t.includes('Kotlin') || t.includes('Expo'))).length,
    private: projects.filter(p => p.visibility === 'private').length
  };

  const filteredProjects = projects.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'private') return p.visibility === 'private';
    if (filter === 'aiml') return p.category === 'aiml' || p.tags?.includes('aiml');
    if (filter === 'fullstack') return p.category === 'fullstack' || p.category === 'systems';
    if (filter === 'mobile') return p.category === 'mobile' || p.techStack?.some(t => t.includes('Native') || t.includes('Kotlin') || t.includes('Expo'));
    return p.category === filter;
  });

  const getBadgeClass = (category) => {
    switch (category) {
      case 'aiml': return 'healthcare-badge';
      case 'fullstack': return 'job-badge';
      case 'mobile': return 'mobile-badge';
      case 'systems': return 'car-badge';
      default: return 'shop-badge';
    }
  };

  const getIcon = (category) => {
    switch (category) {
      case 'aiml': return 'fas fa-heartbeat';
      case 'fullstack': return 'fas fa-server';
      case 'mobile': return 'fas fa-mobile-alt';
      case 'systems': return 'fas fa-car-side';
      default: return 'fas fa-layer-group';
    }
  };

  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">ENGINEERING PORTFOLIO</span>
          <h2 className="section-title">Production Systems, Healthcare AI &amp; Full-Stack</h2>
          <p className="section-caption">
            Comprehensive production repositories, research prototypes, and enterprise healthcare platforms engineered for real-world reliability.
          </p>
          <div className="title-underline"></div>
        </div>

        {/* Project Filters */}
        <div className="project-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`} 
            onClick={() => setFilter('all')}
          >
            All Work ({filterCounts.all})
          </button>
          <button 
            className={`filter-btn ${filter === 'aiml' ? 'active' : ''}`} 
            onClick={() => setFilter('aiml')}
          >
            AI &amp; Healthcare ({filterCounts.aiml})
          </button>
          <button 
            className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`} 
            onClick={() => setFilter('fullstack')}
          >
            Full-Stack &amp; Cloud ({filterCounts.fullstack})
          </button>
          <button 
            className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`} 
            onClick={() => setFilter('mobile')}
          >
            Mobile Apps ({filterCounts.mobile})
          </button>
          <button 
            className={`filter-btn ${filter === 'private' ? 'active' : ''}`} 
            onClick={() => setFilter('private')}
          >
            <i className="fas fa-lock" style={{ marginRight: '6px', fontSize: '0.8rem' }}></i>
            Private Repos ({filterCounts.private})
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((proj) => (
            <div className="project-card glass-card" key={proj.id}>
              <div className="project-card-header">
                <div className="project-header-left">
                  <div className={`project-icon-badge ${getBadgeClass(proj.category)}`}>
                    <i className={getIcon(proj.category)}></i>
                  </div>
                  {proj.visibility === 'private' ? (
                    <span className="project-visibility-badge private" title="Private Enterprise Repository">
                      <i className="fas fa-lock"></i> Private Repo
                    </span>
                  ) : (
                    <span className="project-visibility-badge public" title="Open Source Public Repository">
                      <i className="fas fa-globe"></i> Open Source
                    </span>
                  )}
                </div>

                <div className="project-external-links">
                  <a 
                    href={proj.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="link-btn" 
                    title={proj.visibility === 'private' ? "Private Repository on GitHub (Collaborator access required)" : "View Source on GitHub"}
                  >
                    <i className={proj.visibility === 'private' ? "fas fa-lock" : "fab fa-github"}></i>
                  </a>
                  <button 
                    className="link-btn" 
                    onClick={() => setActiveProject(proj)} 
                    title="Detailed Architecture & Specifications"
                  >
                    <i className="fas fa-expand-alt"></i>
                  </button>
                </div>
              </div>

              <div className="project-body">
                <span className="project-type-tag">{proj.type}</span>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-tagline">{proj.tagline}</p>
                <p className="project-description">{proj.description}</p>

                <div className="project-features">
                  {proj.features.map((feat, i) => (
                    <div className="feature-line" key={i}>
                      <i className="fas fa-check"></i>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="project-tech-pills">
                  {proj.techStack.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <a 
                  href={proj.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`btn-project-cta ${proj.visibility === 'private' ? 'private-cta' : ''}`}
                >
                  <span>{proj.visibility === 'private' ? 'Inspect on GitHub (Private)' : 'Inspect on GitHub'}</span>
                  <i className={proj.visibility === 'private' ? "fas fa-lock" : "fas fa-external-link-alt"}></i>
                </a>
                <button 
                  className="btn-project-secondary"
                  onClick={() => setActiveProject(proj)}
                >
                  <span>Architecture</span>
                  <i className="fas fa-info-circle"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal 
        project={activeProject} 
        onClose={() => setActiveProject(null)} 
      />
    </section>
  );
}
