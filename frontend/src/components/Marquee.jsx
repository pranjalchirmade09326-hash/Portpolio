import React from 'react';

const technologies = [
  { name: "React.js", icon: "fab fa-react" },
  { name: "Next.js", icon: "fas fa-layer-group" },
  { name: "Tailwind CSS", icon: "fas fa-wind" },
  { name: "JavaScript (ES6+)", icon: "fab fa-js-square" },
  { name: "TypeScript", icon: "fas fa-code" },
  { name: "Java (Core & OOP)", icon: "fab fa-java" },
  { name: "Spring Boot", icon: "fas fa-leaf" },
  { name: "Node.js", icon: "fab fa-node-js" },
  { name: "Express.js", icon: "fas fa-server" },
  { name: "RESTful APIs", icon: "fas fa-network-wired" },
  { name: "JWT Auth", icon: "fas fa-key" },
  { name: "Python", icon: "fab fa-python" },
  { name: "MySQL", icon: "fas fa-database" },
  { name: "PostgreSQL", icon: "fas fa-database" },
  { name: "MongoDB", icon: "fas fa-leaf" },
  { name: "Redis", icon: "fas fa-bolt" },
  { name: "Docker", icon: "fab fa-docker" },
  { name: "Git & GitHub", icon: "fab fa-git-alt" },
  { name: "Postman", icon: "fas fa-vial" }
];

export default function Marquee() {
  return (
    <section className="tech-static-section" id="tech-stack">
      <div className="tech-static-container">
        <div className="tech-static-header">
          <span className="tech-static-tag">CORE TECHNICAL ARSENAL</span>
          <h3 className="tech-static-title">Technologies &amp; Frameworks I Work With</h3>
        </div>

        <div className="tech-static-badges">
          {technologies.map((tech, idx) => (
            <div className="tech-static-pill" key={idx}>
              <i className={tech.icon}></i>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
