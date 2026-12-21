'use client';

import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Chatbot from './Chatbot';
import Hero from './Hero';
import MyStory from './MyStory';
import Experience from './Experience';
import Projects from './Projects';
import Skills from './Skills';
import Education from './Education';
import Contact from './Contact';
import Footer from './Footer';
import { portfolioData } from '../data/portfolioData';

export default function PortfolioApp() {
  const { profile, stats, experience, projects, education } = portfolioData;
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="portfolio-app">
      <Navbar
        profile={profile}
        projects={projects}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main id="main-content" className="main-content">
        <Hero profile={profile} stats={stats} />
        <Projects projects={projects} />
        <MyStory profile={profile} />
        <Experience experience={experience} />
        <Skills />
        <Education education={education} />
        <Contact profile={profile} />
      </main>

      <Footer profile={profile} />

      <Chatbot
        profile={profile}
        projects={projects}
        experience={experience}
        education={education}
        stats={stats}
      />
    </div>
  );
}
