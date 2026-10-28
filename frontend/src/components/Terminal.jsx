import React, { useState, useRef, useEffect } from 'react';

const commands = {
  help: `Available commands:
  - whoami     : Developer summary & core focus
  - skills     : Complete technology stack overview
  - projects   : Featured repositories & system highlights
  - experience : Current AI/ML industry internship
  - education  : University degree (8.90 CGPA) & CDAC diploma
  - socials    : Direct LinkedIn & GitHub profile links
  - contact    : Email address and phone number
  - clear      : Clear console output`,

  whoami: `Pranjal Chirmade
  Full-Stack Software Developer · AI/ML Solutions
  Location: Pune, Maharashtra, India
  Background: B.E. Computer Science (8.90 CGPA) + CDAC PG Diploma in Mobile Computing.
  Focus: Decoupled Web Platforms, RESTful Microservices, Scalable MySQL schemas, and Healthcare AI.`,

  skills: `=== Technical Competencies ===
  - Languages: Java, JavaScript (ES6+), TypeScript, Python, C/C++, SQL, HTML5
  - Frontend: React.js, Next.js, Redux Toolkit, Tailwind CSS, Vite, CSS3
  - Backend: Node.js, Express.js, Java Spring Boot, REST APIs, Microservices
  - Databases: MySQL, PostgreSQL, MongoDB, Redis, ACID Transactions
  - DevOps/Cloud: Docker, Git & GitHub, AWS Basics, Linux/Bash, Postman, Vercel
  - AI/ML: Machine Learning, Scikit-Learn, Pandas, Health Risk Prediction
  - Security: JWT, Role-Based Access Control (RBAC), Bcrypt Hashing`,

  projects: `=== Featured Software Repositories ===
  1. SevaHealth AI [Python & AI/ML]
     Preventive Healthcare & NCD Early-Warning Platform.
     URL: https://github.com/pranjalchirmade09326-hash/SevaHealthAI

  2. JobConnect Portal [React, Node, Express, MySQL, JWT]
     Full-stack enterprise recruitment application with 3-tier RBAC.
     URL: https://github.com/pranjalchirmade09326-hash/Jobconnect

  3. CarCare Station Manager [React, Express, MySQL, Payments]
     Automated workshop booking, vehicle tracking, and invoicing.
     URL: https://github.com/pranjalchirmade09326-hash/Carservicestation

  4. Shopease E-Commerce [React, Express, MySQL, Bcrypt]
     Decoupled online retail engine with transactional stock safety.
     URL: https://github.com/pranjalchirmade09326-hash/Shopease`,

  experience: `=== Professional Experience ===
  - Software Engineer Intern (AI/ML) @ Good Health 24/7 (KinGuard)
    Duration: Aug 2026 - Present | Mode: Remote
    Reporting to: Dr. Kalyan Kalwa
    Key Focus: Digital healthcare solutions, early disease risk prediction, feature engineering.`,

  education: `=== Academic Qualifications ===
  1. Bachelor of Engineering (B.E.) - Computer Science & Engineering
     North Maharashtra University (NMU), Jalgaon | 2019 - 2023
     Result: CGPA 8.90 / 10 (First Class with Distinction)

  2. PG Diploma in Mobile Computing
     Centre for Development of Advanced Computing (C-DAC)
     Focus: Advanced enterprise architectures, Spring Boot, Java, mobile & cloud systems.`,

  socials: `=== Online Profiles & Code ===
  - LinkedIn: https://www.linkedin.com/in/pranjal-chirmade/
  - GitHub: https://github.com/pranjalchirmade09326-hash`,

  contact: `=== Direct Contact Details ===
  - Email : pranjalchirmade09326@gmail.com
  - Phone : +91-9270756299
  - City  : Pune, Maharashtra, India`
};

export default function Terminal() {
  const [history, setHistory] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const terminalBodyRef = useRef(null);

  const executeCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const output = commands[cmd] || `Command not recognized: '${raw}'. Type 'help' for available commands.`;
    setHistory(prev => [...prev, { command: raw, output }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
      setInputVal("");
    }
  };

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <section className="terminal-section" id="terminal">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">INTERACTIVE DEVELOPER CONSOLE</span>
          <h2 className="section-title">Developer Terminal Emulator</h2>
          <p className="section-caption">Explore my skillset, repositories, and credentials interactively via CLI commands or quick-click buttons.</p>
          <div className="title-underline"></div>
        </div>

        <div className="terminal-wrapper glass-card">
          <div className="terminal-header">
            <div className="terminal-window-controls">
              <span className="control-dot dot-red"></span>
              <span className="control-dot dot-yellow"></span>
              <span className="control-dot dot-green"></span>
            </div>
            <div className="terminal-window-title">pranjal@developer-machine:~ (zsh)</div>
            <div className="terminal-badge-chip"><i className="fas fa-circle-notch fa-spin"></i> Live Console</div>
          </div>

          <div className="terminal-quick-buttons">
            <span className="quick-label">Quick Commands:</span>
            {['whoami', 'skills', 'projects', 'experience', 'socials', 'contact', 'help', 'clear'].map(c => (
              <button 
                className="cmd-pill" 
                key={c}
                onClick={() => executeCommand(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="terminal-body" ref={terminalBodyRef} id="terminalBody">
            <div className="terminal-line welcome-line">
              <span className="term-cyan">Welcome to Pranjal Chirmade's Developer Terminal (v2.6)</span>
            </div>
            <div className="terminal-line info-line">
              Type <span className="term-yellow">'help'</span> or click the command buttons above to explore.
            </div>

            <div className="terminal-output">
              {history.map((h, i) => (
                <div className="terminal-command-block" key={i} style={{ marginBottom: '1rem' }}>
                  <div className="terminal-line">
                    <span className="term-cyan">pranjal@portfolio:~$</span> <strong>{h.command}</strong>
                  </div>
                  <pre style={{ 
                    whiteSpace: 'pre-wrap', 
                    fontFamily: 'inherit', 
                    color: '#cbd5e1', 
                    margin: '0.4rem 0 0 0' 
                  }}>
                    {h.output}
                  </pre>
                </div>
              ))}
            </div>

            <div className="terminal-input-row">
              <span className="terminal-prompt">pranjal@portfolio:~$</span>
              <input 
                type="text" 
                className="terminal-input" 
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (e.g. skills, projects, whoami)..." 
                autoComplete="off" 
                spellCheck="false"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
