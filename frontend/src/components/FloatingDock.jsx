import React from 'react';

export default function FloatingDock({ profile }) {
  return (
    <aside className="floating-social-dock" aria-label="Quick Social Links">
      <a 
        href={profile.linkedinUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="social-dock-btn linkedin-dock" 
        title="View LinkedIn Profile"
      >
        <i className="fab fa-linkedin-in"></i>
        <span className="dock-tooltip">LinkedIn Profile</span>
      </a>
      <a 
        href={profile.githubUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="social-dock-btn github-dock" 
        title="View GitHub Repositories"
      >
        <i className="fab fa-github"></i>
        <span className="dock-tooltip">GitHub Profile</span>
      </a>
      <div className="dock-line"></div>
    </aside>
  );
}
