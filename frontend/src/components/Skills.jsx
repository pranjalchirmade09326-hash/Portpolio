import React, { useState } from 'react';

const skillCategories = [
  {
    id: "aiml",
    title: "AI & LLM Development",
    icon: "fas fa-brain",
    skills: [
      { name: "LLM Fundamentals", icon: "fas fa-brain", highlight: true },
      { name: "Prompt Engineering", icon: "fas fa-terminal", highlight: true },
      { name: "AI Agent Concepts & Workflows", icon: "fas fa-network-wired", highlight: true },
      { name: "Gemini API (Working Knowledge)", icon: "fas fa-sparkles", highlight: true },
      { name: "Claude & ChatGPT AI Productivity", icon: "fas fa-robot", highlight: true },
      { name: "Video-Intake & Clinical Workflows", icon: "fas fa-video", highlight: true },
      { name: "Python (AI / ML & Async)", icon: "fab fa-python", highlight: true },
      { name: "Machine Learning (Scikit-Learn)", icon: "fas fa-cogs", highlight: false },
      { name: "FastMCP & Agent Tool Calling", icon: "fas fa-plug", highlight: false }
    ]
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: "fas fa-code",
    skills: [
      { name: "Python (AI, FastAPI, Scripts)", icon: "fab fa-python", highlight: true },
      { name: "JavaScript (ES6+)", icon: "fab fa-js", highlight: true },
      { name: "TypeScript", icon: "fas fa-code", highlight: true },
      { name: "Java (Core, OOP, Multithreading)", icon: "fab fa-java", highlight: true },
      { name: "SQL (PostgreSQL, MySQL)", icon: "fas fa-database", highlight: true },
      { name: "C / C++", icon: "fas fa-microchip", highlight: false },
      { name: "HTML5 / Semantic Web", icon: "fab fa-html5", highlight: false }
    ]
  },
  {
    id: "frontend",
    title: "Frontend & Client-Side",
    icon: "fas fa-laptop-code",
    skills: [
      { name: "React.js (Hooks, Context)", icon: "fab fa-react", highlight: true },
      { name: "Next.js (SSR / SSG / App Router)", icon: "fas fa-layer-group", highlight: true },
      { name: "React Native & Expo (Mobile Apps)", icon: "fas fa-mobile-alt", highlight: true },
      { name: "Redux Toolkit", icon: "fas fa-cubes", highlight: false },
      { name: "Tailwind CSS", icon: "fas fa-wind", highlight: true },
      { name: "CSS3 & Glassmorphism", icon: "fab fa-css3-alt", highlight: false },
      { name: "Vite Build Tool", icon: "fas fa-bolt", highlight: false },
      { name: "Responsive & Mobile-First UI/UX", icon: "fas fa-mobile-alt", highlight: false }
    ]
  },
  {
    id: "backend",
    title: "Backend & API Architecture",
    icon: "fas fa-server",
    skills: [
      { name: "Node.js (Async Event-Loop)", icon: "fab fa-node-js", highlight: true },
      { name: "Express.js REST Framework", icon: "fas fa-route", highlight: true },
      { name: "FastAPI (Python Async Microservices)", icon: "fas fa-bolt", highlight: true },
      { name: "Spring Boot (MVC, Security)", icon: "fas fa-leaf", highlight: true },
      { name: "RESTful API Design & OpenAPI", icon: "fas fa-network-wired", highlight: true },
      { name: "Microservices Architecture", icon: "fas fa-network-wired", highlight: false },
      { name: "Hibernate / Spring Data JPA", icon: "fas fa-database", highlight: false }
    ]
  },
  {
    id: "databases",
    title: "Databases, ORM & Caching",
    icon: "fas fa-database",
    skills: [
      { name: "MySQL (Relational Schema)", icon: "fas fa-database", highlight: true },
      { name: "PostgreSQL", icon: "fas fa-database", highlight: true },
      { name: "MongoDB (NoSQL)", icon: "fas fa-leaf", highlight: true },
      { name: "Redis In-Memory Cache", icon: "fas fa-bolt", highlight: true },
      { name: "ACID Transactions & Locking", icon: "fas fa-shield-alt", highlight: false },
      { name: "Prisma / Mongoose ORM", icon: "fas fa-code", highlight: false }
    ]
  },
  {
    id: "devops",
    title: "Cloud, DevOps & Tools",
    icon: "fas fa-cloud",
    skills: [
      { name: "Docker (Containerization)", icon: "fab fa-docker", highlight: true },
      { name: "Git Version Control", icon: "fab fa-git-alt", highlight: true },
      { name: "GitHub & CI/CD Actions", icon: "fab fa-github", highlight: true },
      { name: "AWS Fundamentals (EC2, S3)", icon: "fab fa-aws", highlight: false },
      { name: "Linux CLI & Bash", icon: "fab fa-linux", highlight: false },
      { name: "Postman API Testing", icon: "fas fa-vial", highlight: true }
    ]
  },
  {
    id: "healthcare-ai",
    title: "Healthcare AI & Standards",
    icon: "fas fa-heartbeat",
    skills: [
      { name: "HL7 FHIR R4 Clinical Standards", icon: "fas fa-hospital", highlight: true },
      { name: "Early Disease Predictive Modeling", icon: "fas fa-heartbeat", highlight: true },
      { name: "Clinical Decision Support (CDS)", icon: "fas fa-stethoscope", highlight: true },
      { name: "Health Vitals Telemetry", icon: "fas fa-wave-square", highlight: false },
      { name: "Data Preprocessing & Pandas", icon: "fas fa-table", highlight: false }
    ]
  },
  {
    id: "security",
    title: "Security & Identity",
    icon: "fas fa-shield-alt",
    skills: [
      { name: "JWT (JSON Web Tokens)", icon: "fas fa-key", highlight: true },
      { name: "Role-Based Access Control (RBAC)", icon: "fas fa-user-shield", highlight: true },
      { name: "Bcrypt Password Hashing", icon: "fas fa-lock", highlight: false },
      { name: "OAuth 2.0 Identity Flows", icon: "fas fa-id-card", highlight: false },
      { name: "CORS & Rate Limiting", icon: "fas fa-network-wired", highlight: false }
    ]
  },
  {
    id: "core",
    title: "System Design & CS Principles",
    icon: "fas fa-project-diagram",
    skills: [
      { name: "Data Structures & Algorithms", icon: "fas fa-sitemap", highlight: true },
      { name: "Object-Oriented Design (OOP)", icon: "fas fa-shapes", highlight: true },
      { name: "SOLID Principles", icon: "fas fa-cube", highlight: false },
      { name: "Decoupled Client-Server Arch", icon: "fas fa-arrows-alt-h", highlight: false },
      { name: "Agile / Scrum Methodologies", icon: "fas fa-users", highlight: false }
    ]
  }
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredCategories = activeCategory === "all"
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeCategory);

  return (
    <section className="skills-section" id="skills">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">TOPICS &amp; TOOLBOX</span>
          <h2 className="section-title">Core Competencies &amp; Technical Skills</h2>
          <p className="section-caption">Core technologies, frameworks, infrastructure, and architectural principles applied across full-stack and AI software development.</p>
          <div className="title-underline"></div>
        </div>

        {/* Skill Category Filter Tabs */}
        <div className="skill-filters">
          <button 
            className={`skill-filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Disciplines
          </button>
          <button 
            className={`skill-filter-btn ${activeCategory === 'languages' ? 'active' : ''}`}
            onClick={() => setActiveCategory('languages')}
          >
            Languages
          </button>
          <button 
            className={`skill-filter-btn ${activeCategory === 'frontend' ? 'active' : ''}`}
            onClick={() => setActiveCategory('frontend')}
          >
            Frontend &amp; UI
          </button>
          <button 
            className={`skill-filter-btn ${activeCategory === 'backend' ? 'active' : ''}`}
            onClick={() => setActiveCategory('backend')}
          >
            Backend &amp; APIs
          </button>
          <button 
            className={`skill-filter-btn ${activeCategory === 'databases' ? 'active' : ''}`}
            onClick={() => setActiveCategory('databases')}
          >
            Databases &amp; Caching
          </button>
          <button 
            className={`skill-filter-btn ${activeCategory === 'devops' ? 'active' : ''}`}
            onClick={() => setActiveCategory('devops')}
          >
            Cloud &amp; DevOps
          </button>
          <button 
            className={`skill-filter-btn ${activeCategory === 'aiml' ? 'active' : ''}`}
            onClick={() => setActiveCategory('aiml')}
          >
            AI / ML
          </button>
          <button 
            className={`skill-filter-btn ${activeCategory === 'core' ? 'active' : ''}`}
            onClick={() => setActiveCategory('core')}
          >
            System Design
          </button>
        </div>

        <div className="skills-grid">
          {filteredCategories.map(category => (
            <div className="skill-category-card glass-card" key={category.id}>
              <div className="skill-card-header">
                <div className="skill-icon"><i className={category.icon}></i></div>
                <h3>{category.title}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span 
                    className={`skill-tag ${skill.highlight ? 'highlighted' : ''}`} 
                    key={idx}
                  >
                    <i className={skill.icon}></i> {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
