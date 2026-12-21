'use client';

import React from 'react';
import Link from 'next/link';
import { portfolioData } from '../../data/portfolioData';

export default function ResumePage() {
  const { profile, experience, education } = portfolioData;

  const resumeProjects = [
    {
      title: 'Personal Health Assistant (PHA)',
      stack: 'Python, FastAPI, Gemini API, PostgreSQL, React.js',
      bullets: [
        'Built an AI health assistant that collects user symptoms, answers health queries, and generates clear summaries using structured LLM prompts.',
        'Integrated FastAPI endpoints with PostgreSQL storage and input validation to maintain context across multi-turn conversations.',
        'Added prompt guardrails and fallback responses to keep guidance accurate and prevent off-topic outputs.',
      ],
    },
    {
      title: 'Job Portal Web Application',
      stack: 'React.js, Node.js, Express.js, MySQL, JWT',
      bullets: [
        'Developed a full-stack job portal supporting job listings, applications, and role-based access for Job Seekers, Employers, and Admins.',
        'Implemented RESTful CRUD APIs, search and filtering, and JWT authentication tested end-to-end with Postman.',
      ],
    },
    {
      title: 'AI Task & Workflow Automation Agent',
      stack: 'Python, FastAPI, LangChain, Gemini API, REST APIs',
      bullets: [
        'Created a tool-calling AI agent that breaks down user requests into sequential steps and executes external API calls automatically.',
        'Implemented structured JSON output parsing, retry logic, and step-by-step execution logs for reliable debugging.',
      ],
    },
    {
      title: 'Multi-Document RAG Q&A Assistant Agent',
      stack: 'Python, LangGraph, FAISS, FastAPI, Gemini API',
      bullets: [
        'Built a document Q&A agent using text chunking, vector embeddings, and similarity search to answer questions from uploaded PDFs.',
        'Added conversation memory and source-grounded response checks to minimize hallucinations and improve answer accuracy.',
      ],
    },
  ];

  const skillRows = [
    {
      label: 'Agentic AI & LLMs',
      value:
        'Agentic AI Workflows, Multi-Agent Systems, Tool & Function Calling, RAG (Retrieval-Augmented Generation), Prompt Engineering, LangChain, LangGraph, Gemini API, OpenAI API, Context & Memory Management',
    },
    { label: 'Languages', value: 'Python, Java, JavaScript (ES6+), SQL' },
    {
      label: 'Backend & APIs',
      value: 'FastAPI, Node.js, Express.js, Spring Boot, RESTful APIs, API Integration, JWT Authentication',
    },
    {
      label: 'Frontend & Databases',
      value: 'React.js, Next.js, HTML5, CSS3, PostgreSQL, MySQL, Vector Databases (FAISS, ChromaDB)',
    },
    {
      label: 'Tools & Core Concepts',
      value: 'Docker, Git, GitHub, Postman, Swagger / OpenAPI, OOP, Data Structures, CRUD, Workflow Automation',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f4f4f5', padding: '24px 16px', color: '#111827' }}>
      <div
        className="no-print"
        style={{
          maxWidth: '850px',
          margin: '0 auto 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '8px',
            background: '#18181b',
            color: '#fafafa',
            fontSize: '0.88rem',
            fontWeight: 500,
          }}
        >
          <i className="fas fa-arrow-left"></i> Back to Portfolio
        </Link>
        <button
          onClick={() => window.print()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '8px',
            background: '#7c3aed',
            color: '#ffffff',
            fontSize: '0.88rem',
            fontWeight: 600,
          }}
        >
          <i className="fas fa-print"></i> Print / Save as PDF
        </button>
      </div>

      <article
        style={{
          maxWidth: '850px',
          margin: '0 auto',
          background: '#ffffff',
          padding: '36px 44px',
          borderRadius: '8px',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)',
          fontFamily: 'Arial, Helvetica, sans-serif',
          lineHeight: 1.45,
        }}
      >
        <header style={{ borderBottom: '2px solid #111827', paddingBottom: '12px', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 700, letterSpacing: '0.02em', margin: 0 }}>
            PRANJAL CHIRMADE
          </h1>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#374151', marginTop: '2px' }}>
            {profile.role}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#4b5563', marginTop: '6px' }}>
            Pune, Maharashtra | {profile.phone} | {profile.email}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#4b5563', marginTop: '2px' }}>
            LinkedIn:{' '}
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>
              linkedin.com/in/pranjal-chirmade
            </a>{' '}
            | GitHub:{' '}
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>
              github.com/pranjalchirmade09326-hash
            </a>
          </div>
        </header>

        <section style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, borderBottom: '1px solid #d1d5db', paddingBottom: '3px', marginBottom: '6px' }}>
            OBJECTIVE
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#1f2937' }}>{profile.summary}</p>
        </section>

        <section style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, borderBottom: '1px solid #d1d5db', paddingBottom: '3px', marginBottom: '8px' }}>
            TECHNICAL SKILLS
          </h2>
          <div style={{ display: 'grid', gap: '5px', fontSize: '0.86rem' }}>
            {skillRows.map((row) => (
              <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '170px 1fr', gap: '10px' }}>
                <strong style={{ color: '#111827' }}>{row.label}:</strong>
                <span style={{ color: '#1f2937' }}>{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, borderBottom: '1px solid #d1d5db', paddingBottom: '3px', marginBottom: '8px' }}>
            EXPERIENCE
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem' }}>
            <span>
              {experience.role} | {experience.company} — {experience.mode}
            </span>
            <span>{experience.period}</span>
          </div>
          <ul style={{ marginTop: '6px', paddingLeft: '18px', fontSize: '0.86rem', color: '#1f2937', listStyle: 'disc' }}>
            {experience.bullets.map((b, i) => (
              <li key={i} style={{ marginBottom: '3px' }}>
                {b}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, borderBottom: '1px solid #d1d5db', paddingBottom: '3px', marginBottom: '8px' }}>
            PROJECTS
          </h2>
          {resumeProjects.map((proj) => (
            <div key={proj.title} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.89rem', gap: '8px', flexWrap: 'wrap' }}>
                <strong>{proj.title}</strong>
                <span style={{ fontWeight: 600, color: '#374151', fontSize: '0.84rem' }}>{proj.stack}</span>
              </div>
              <ul style={{ marginTop: '3px', paddingLeft: '18px', fontSize: '0.85rem', color: '#1f2937', listStyle: 'disc' }}>
                {proj.bullets.map((b, idx) => (
                  <li key={idx} style={{ marginBottom: '2px' }}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: '14px' }}>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, borderBottom: '1px solid #d1d5db', paddingBottom: '3px', marginBottom: '6px' }}>
            EDUCATION
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700 }}>
            <span>Bachelor of Engineering (B.E.) in Computer Science and Engineering</span>
            <span>{education[0]?.period}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#374151' }}>
            <span>{education[0]?.institution}</span>
            <span>{education[0]?.grade}</span>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, borderBottom: '1px solid #d1d5db', paddingBottom: '3px', marginBottom: '6px' }}>
            CERTIFICATIONS
          </h2>
          <ul style={{ paddingLeft: '18px', fontSize: '0.86rem', color: '#1f2937', listStyle: 'disc' }}>
            <li>Google AI / Generative AI Certification — Google</li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>• Post Graduate Diploma in Mobile Computing (PG-DMC) — C-DAC</span>
              <span>Aug 2025 – Feb 2026</span>
            </li>
          </ul>
        </section>
      </article>

      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: #ffffff !important;
          }
        }
      `}</style>
    </div>
  );
}
