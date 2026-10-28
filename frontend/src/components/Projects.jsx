import React, { useState } from 'react';
import ProjectModal from './ProjectModal';

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const getBadgeClass = (category) => {
    switch (category) {
      case 'aiml': return 'healthcare-badge';
      case 'fullstack': return 'job-badge';
      case 'systems': return 'car-badge';
      default: return 'shop-badge';
    }
  };

  const getIcon = (category) => {
    switch (category) {
      case 'aiml': return 'fas fa-heartbeat';
      case 'fullstack': return 'fas fa-briefcase';
      case 'systems': return 'fas fa-car-side';
      default: return 'fas fa-shopping-bag';
    }
  };

  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">MAKING WAVES</span>
          <h2 className="section-title">Collective Impact &amp; Featured Projects</h2>
          <p className="section-caption">Explore full-stack platforms and intelligent software engineered for tangible real-world results.</p>
          <div class="title-underline"></div>
        </div>

        {/* Project Filters */}
        <div className="project-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`} 
            onClick={() => setFilter('all')}
          >
            All Projects ({projects.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`} 
            onClick={() => setFilter('fullstack')}
          >
            Full-Stack MERN
          </button>
          <button 
            className={`filter-btn ${filter === 'aiml' ? 'active' : ''}`} 
            onClick={() => setFilter('aiml')}
          >
            AI &amp; Healthcare
          </button>
          <button 
            className={`filter-btn ${filter === 'systems' ? 'active' : ''}`} 
            onClick={() => setFilter('systems')}
          >
            Management Systems
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((proj) => (
            <div className="project-card glass-card" key={proj.id}>
              <div className="project-card-header">
                <div className={`project-icon-badge ${getBadgeClass(proj.category)}`}>
                  <i className={getIcon(proj.category)}></i>
                </div>
                <div className="project-external-links">
                  <a 
                    href={proj.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="link-btn" 
                    title="View Source on GitHub"
                  >
                    <i className="fab fa-github"></i>
                  </a>
                  <button 
                    className="link-btn" 
                    onClick={() => setActiveProject(proj)} 
                    title="Detailed Architecture"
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
                  className="btn-project-cta"
                >
                  <span>Inspect on GitHub</span>
                  <i className="fas fa-external-link-alt"></i>
                </a>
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
