'use client';

import React, { useState, useEffect } from 'react';

export default function Navbar({ profile, projects = [], theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { label: 'About', href: '#story' },
    { label: 'Experience', href: '#experience' },
    { label: 'Portfolio', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  const commandItems = [
    ...navItems.map((item) => ({
      title: `Go to ${item.label}`,
      meta: 'Section',
      action: () => {
        window.location.hash = item.href;
        setCmdOpen(false);
      },
    })),
    ...projects.map((p) => ({
      title: p.title,
      meta: p.type || 'Project',
      action: () => {
        window.location.hash = '#projects';
        setCmdOpen(false);
      },
    })),
    {
      title: 'Open AI Assistant',
      meta: 'Action',
      action: () => {
        setCmdOpen(false);
        window.dispatchEvent(new CustomEvent('open-chatbot'));
      },
    },
    {
      title: 'Toggle Light / Dark Theme',
      meta: 'Action',
      action: () => {
        toggleTheme();
        setCmdOpen(false);
      },
    },
    {
      title: 'View GitHub Profile',
      meta: 'External',
      action: () => {
        window.open(profile.githubUrl, '_blank', 'noopener,noreferrer');
        setCmdOpen(false);
      },
    },
    {
      title: 'View LinkedIn Profile',
      meta: 'External',
      action: () => {
        window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer');
        setCmdOpen(false);
      },
    },
  ];

  const filteredCommands = commandItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.meta.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="navbar" id="navbar">
        <div className="nav-container">
          <a href="#hero" className="brand-logo">
            <span className="brand-dot" aria-hidden="true"></span>
            <span>Pranjal Chirmade</span>
          </a>

          <div className="nav-right">
            <nav className={`nav-links ${mobileOpen ? 'active' : ''}`} id="navLinks">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-item"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="cmd-trigger"
              onClick={() => {
                setQuery('');
                setCmdOpen(true);
              }}
              aria-label="Open search command palette"
            >
              <i className="fas fa-search" style={{ fontSize: '0.75rem' }}></i>
              <span className="cmd-label">Search</span>
              <kbd className="cmd-kbd">⌘K</kbd>
            </button>

            <button
              type="button"
              className="btn-theme-toggle"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle color theme"
            >
              <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
            </button>

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              <i className={mobileOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
            </button>
          </div>
        </div>
      </header>

      {cmdOpen && (
        <div className="modal-backdrop" onClick={() => setCmdOpen(false)}>
          <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-row">
              <i className="fas fa-search" style={{ color: 'var(--text-muted)' }}></i>
              <input
                type="text"
                className="cmd-input"
                placeholder="Search sections, projects, or actions..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <kbd className="cmd-kbd">ESC</kbd>
            </div>
            <div className="cmd-list">
              {filteredCommands.length === 0 ? (
                <div style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  No matching commands found.
                </div>
              ) : (
                filteredCommands.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="cmd-item"
                    onClick={item.action}
                  >
                    <span>{item.title}</span>
                    <span className="cmd-kbd">{item.meta}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
