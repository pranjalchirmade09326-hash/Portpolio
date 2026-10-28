import React from 'react';

const technologies = [
  { name: "React.js", icon: "fab fa-react" },
  { name: "Next.js", icon: "fas fa-layer-group" },
  { name: "Node.js", icon: "fab fa-node-js" },
  { name: "Express.js", icon: "fas fa-server" },
  { name: "Java (Core & OOP)", icon: "fab fa-java" },
  { name: "Spring Boot", icon: "fas fa-leaf" },
  { name: "MySQL", icon: "fas fa-database" },
  { name: "PostgreSQL", icon: "fas fa-database" },
  { name: "MongoDB", icon: "fas fa-leaf" },
  { name: "Redis", icon: "fas fa-bolt" },
  { name: "JavaScript (ES6+)", icon: "fab fa-js-square" },
  { name: "TypeScript", icon: "fas fa-code" },
  { name: "Python", icon: "fab fa-python" },
  { name: "Docker", icon: "fab fa-docker" },
  { name: "Git & GitHub", icon: "fab fa-git-alt" },
  { name: "JWT Authentication", icon: "fas fa-key" },
  { name: "Tailwind CSS", icon: "fas fa-wind" },
  { name: "RESTful APIs", icon: "fas fa-network-wired" },
  { name: "Postman", icon: "fas fa-vial" }
];

export default function Marquee() {
  return (
    <section className="tech-marquee-section">
      <div className="marquee-title-wrapper">
        <span className="marquee-tag">AS FEATURED ON &amp; POWERED BY</span>
      </div>
      <div className="marquee-wrapper">
        <div className="marquee-track" id="marqueeTrack">
          {technologies.concat(technologies).map((tech, idx) => (
            <div className="marquee-item" key={idx}>
              <i className={tech.icon}></i> {tech.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
