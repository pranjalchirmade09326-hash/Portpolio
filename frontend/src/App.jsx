import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FloatingDock from './components/FloatingDock';
import FloatingContact from './components/FloatingContact';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import MyStory from './components/MyStory';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const { profile, stats, experience, projects, education } = portfolioData;

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="portfolio-app">
      {/* Background Ambience & Photographic Developer Workspace Canvas */}
      <div className="dev-ambient-bg">
        <div className="dev-workspace-backdrop"></div>
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
      </div>

      <FloatingDock profile={profile} />
      <FloatingContact profile={profile} />
      <Navbar profile={profile} theme={theme} toggleTheme={toggleTheme} />
      <Hero profile={profile} stats={stats} />
      <Marquee />
      <MyStory profile={profile} />
      <Experience experience={experience} />
      <Projects projects={projects} />
      <Skills />
      <Education education={education} />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </div>
  );
}
