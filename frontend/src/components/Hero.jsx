import React from 'react';

const buildPillars = [
  {
    icon: 'fas fa-server',
    title: 'Backend & Systems',
    desc: 'High-throughput REST APIs, FastAPI, Node.js/Express, Spring Boot, PostgreSQL, MySQL, and containerized Docker services.',
  },
  {
    icon: 'fas fa-heartbeat',
    title: 'Healthcare Software',
    desc: 'HL7 FHIR R4 clinical data layers, telemedicine workflows, video-intake pipelines, and CDSCO-aligned clinical triage.',
  },
  {
    icon: 'fas fa-brain',
    title: 'AI-Native Products',
    desc: 'LLM workflows, prompt engineering, FastMCP agent tool-calling, ambient SOAP synthesis, and preventive risk intelligence.',
  },
  {
    icon: 'fas fa-layer-group',
    title: 'Mobile & Full-Stack',
    desc: 'End-to-end React 19, Next.js App Router, React Native (Expo), and TypeScript interfaces built for production reliability.',
  },
];

export default function Hero({ profile }) {
  return (
    <>
      <section className="hero-section" id="hero">
        <div className="hero-card">
          <div className="hero-mesh" aria-hidden="true"></div>
          <div className="hero-noise" aria-hidden="true"></div>

          <div className="hero-inner">
            <div className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true"></span>
              <span>AI DEVELOPER BUILDING BACKEND, HEALTHCARE &amp; AI-NATIVE SYSTEMS.</span>
            </div>

            <h1 className="hero-title">{profile.name}</h1>

            <p className="hero-bio">
              Agentic AI &amp; Full-Stack Software Engineer based in <strong>Pune, India</strong>, currently building
              AI-assisted healthcare features and backend services at <strong>Good Health 24/7</strong>.
              Focused on Python, FastAPI, LangChain, LangGraph, RAG systems, React/Next.js, and PostgreSQL.
            </p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-primary-pill">
                <span>View portfolio</span>
                <i className="fas fa-arrow-down" style={{ fontSize: '0.78rem' }}></i>
              </a>
              <a href="#contact" className="btn-outline-pill">
                <span>Contact me</span>
              </a>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-link"
              >
                <i className="fas fa-file-alt"></i>
                <span>View resume</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" aria-label="What I build">
        <div className="section-header-row">
          <div>
            <div className="section-eyebrow">
              <i className="fas fa-cubes"></i>
              <span>CAPABILITIES</span>
            </div>
            <h2 className="section-heading">What I build</h2>
          </div>
        </div>

        <div className="bento-grid-2x2">
          {buildPillars.map((item) => (
            <div className="bento-card" key={item.title}>
              <div className="bento-icon">
                <i className={item.icon}></i>
              </div>
              <h3 className="bento-title">{item.title}</h3>
              <p className="bento-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="worked-with-strip">
          <span className="worked-label">Worked &amp; trained with</span>
          <span className="org-pill">
            Good Health 24/7 <span>· AI Developer</span>
          </span>
          <span className="org-pill">
            C-DAC <span>· PG-DMC</span>
          </span>
          <span className="org-pill">
            NMU <span>· B.E. CSE (8.90 CGPA)</span>
          </span>
        </div>
      </section>
    </>
  );
}
