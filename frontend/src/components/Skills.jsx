import React from 'react';

const skillGroups = [
  {
    title: 'Agentic AI & LLMs',
    icon: 'fas fa-brain',
    skills: [
      { name: 'Agentic AI Workflows', highlight: true },
      { name: 'Multi-Agent Systems', highlight: true },
      { name: 'Tool & Function Calling', highlight: true },
      { name: 'RAG (Retrieval-Augmented Generation)', highlight: true },
      { name: 'Prompt Engineering', highlight: true },
      { name: 'LangChain', highlight: true },
      { name: 'LangGraph', highlight: true },
      { name: 'Gemini API', highlight: false },
      { name: 'OpenAI API', highlight: false },
      { name: 'Context & Memory Management', highlight: false },
    ],
  },
  {
    title: 'Languages',
    icon: 'fas fa-code',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'Java', highlight: false },
      { name: 'JavaScript (ES6+)', highlight: true },
      { name: 'SQL', highlight: true },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: 'fas fa-server',
    skills: [
      { name: 'FastAPI', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: false },
      { name: 'Spring Boot', highlight: false },
      { name: 'RESTful APIs', highlight: true },
      { name: 'API Integration', highlight: false },
      { name: 'JWT Authentication', highlight: false },
    ],
  },
  {
    title: 'Frontend & Databases',
    icon: 'fas fa-database',
    skills: [
      { name: 'React.js', highlight: true },
      { name: 'Next.js', highlight: true },
      { name: 'HTML5 & CSS3', highlight: false },
      { name: 'PostgreSQL', highlight: true },
      { name: 'MySQL', highlight: false },
      { name: 'Vector DBs (FAISS, ChromaDB)', highlight: true },
    ],
  },
  {
    title: 'Tools & Core Concepts',
    icon: 'fas fa-tools',
    skills: [
      { name: 'Docker', highlight: true },
      { name: 'Git & GitHub', highlight: true },
      { name: 'Postman', highlight: false },
      { name: 'Swagger / OpenAPI', highlight: false },
      { name: 'OOP & Data Structures', highlight: false },
      { name: 'CRUD & Workflow Automation', highlight: false },
    ],
  },
];

export default function Skills() {
  return (
    <section className="section-block" id="skills">
      <div className="section-header-row">
        <div>
          <div className="section-eyebrow">
            <i className="fas fa-layer-group"></i>
            <span>TOOLBOX</span>
          </div>
          <h2 className="section-heading">Skills &amp; technologies</h2>
        </div>
      </div>

      <div className="skills-groups">
        {skillGroups.map((group) => (
          <div className="skill-group-card" key={group.title}>
            <div className="skill-group-title">
              <i className={group.icon}></i>
              <span>{group.title}</span>
            </div>
            <div className="skill-pills-wrap">
              {group.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`skill-pill ${skill.highlight ? 'highlight' : ''}`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
