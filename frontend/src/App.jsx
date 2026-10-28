import React from 'react';
import Navbar from './components/Navbar';
import FloatingDock from './components/FloatingDock';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import MyStory from './components/MyStory';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Terminal from './components/Terminal';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const { profile, stats, experience, projects, education } = portfolioData;

  return (
    <div className="portfolio-app">
      {/* Background Ambience & Glowing Orbs */}
      <div className="ocean-ambient-bg">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      <FloatingDock profile={profile} />
      <Navbar profile={profile} />
      <Hero profile={profile} stats={stats} />
      <Marquee />
      <MyStory profile={profile} />
      <Experience experience={experience} />
      <Projects projects={projects} />
      <Skills />
      <Terminal />
      <Education education={education} />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </div>
  );
}
