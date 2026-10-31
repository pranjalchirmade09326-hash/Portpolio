/**
 * Pranjal Chirmade - Portfolio JavaScript
 * Modern Interactive Behaviors & Bodhi Patil Inspired Flow
 */

// Project Deep-Dive Architecture Data
const projectDetails = {
  sevahealth: {
    title: "SevaHealth AI 🏥",
    subtitle: "AI-Native Preventive Healthcare & NCD Early-Warning Platform",
    tagline: "Empowering citizens, clinicians, and health administrators with intelligent preventive care workflows.",
    github: "https://github.com/pranjalchirmade09326-hash/SevaHealthAI",
    architecture: [
      "Integrated screening and early risk assessment for Non-Communicable Diseases (NCDs) including hypertension, diabetes, and cardiovascular indicators.",
      "Explainable AI engine breaking down contributing risk factors into actionable insights for patients and medical staff.",
      "Multi-persona dashboards designed for citizens (self-assessment & lifestyle coaching), healthcare workers (community screening), clinicians (clinical risk reviews), and public health administrators.",
      "Care plan generation integrating lifestyle adjustments, checkup schedules, and nutrition guidelines."
    ],
    techStack: ["Python", "Machine Learning", "Health Data Analytics", "FastAPI / Flask", "REST APIs", "Preventive Care Protocols"],
    keyHighlights: "Developed with accessibility in mind, bridging digital diagnostics with preventive public health."
  },
  jobconnect: {
    title: "JobConnect Job Portal 💼",
    subtitle: "Full-Stack Enterprise Recruitment & Application Platform",
    tagline: "Decoupled architecture connecting job seekers, corporate recruiters, and administrators seamlessly.",
    github: "https://github.com/pranjalchirmade09326-hash/Jobconnect",
    architecture: [
      "Role-Based Access Control (RBAC) securely separating Job Seekers, Employers, and System Admins with JWT tokens.",
      "Comprehensive job lifecycle: drafting openings, salary ranges, location parameters, and applicant tracking status pipelines.",
      "Job application management supporting resume uploads, review statuses (applied, reviewed, shortlisted, rejected), and applicant history.",
      "High-speed indexed search and dynamic filtering by keywords, employment types (full-time, remote, contract), and experience levels."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT Authentication", "REST APIs", "Bcrypt"],
    keyHighlights: "Optimized relational schema ensuring zero orphaned records during employer or application deletion."
  },
  carcare: {
    title: "CarCare Service Station Management 🚗",
    subtitle: "End-to-End Automotive Service Scheduling & Workshop Operations",
    tagline: "Digitizing workshop operations, mechanic allocation, vehicle intake, and payment transactions.",
    github: "https://github.com/pranjalchirmade09326-hash/Carservicestation",
    architecture: [
      "End-to-end service appointment lifecycle: booking slot availability, vehicle inspection, job card generation, and mechanic bay allocation.",
      "Stage-by-stage vehicle tracking: Received, Under Diagnostics, Maintenance In-Progress, Quality Check, Ready for Pickup.",
      "Three-tier user permissions: Vehicle Owners (view progress, pay bills), Workshop Admins (assign tasks, update status), and Super Admins (reports, finances).",
      "Billing, parts replacement logging, automated invoice generation, and integrated payment gateways."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "REST APIs", "Payment Gateway Integration"],
    keyHighlights: "Replaces error-prone manual service logs with automated status notifications and transparent billing."
  },
  shopease: {
    title: "Shopease E-Commerce Platform 🛒",
    subtitle: "High-Performance Full-Stack Online Retail Engine",
    tagline: "Decoupled client-server architecture with transactional inventory management and checkout flows.",
    github: "https://github.com/pranjalchirmade09326-hash/Shopease",
    architecture: [
      "Decoupled React Single Page Application (SPA) frontend interacting with structured Express.js REST endpoints.",
      "ACID-compliant MySQL transactional order handling: preventing inventory overselling through row-level locking.",
      "Secure authentication suite: Bcrypt salted password hashing with stateless JSON Web Tokens stored securely.",
      "Rich shopping cart state management, product catalog filtering, category navigation, and customer order histories."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "Bcrypt", "REST APIs"],
    keyHighlights: "Engineered for resilient inventory synchronization and seamless cross-device shopping experiences."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initMarquee();
  initProjectFilters();
  initSkillFilters();
  initProjectModals();
  initTerminal();
  initScrollSpy();
});

// Navbar Scroll & Mobile Menu
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-item");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      mobileToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
    });

    navItems.forEach(item => {
      item.addEventListener("click", () => {
        mobileToggle.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }
}

// Active Nav Link Spy
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-item");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach(item => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${current}`) {
        item.classList.add("active");
      }
    });
  });
}

// Marquee Cloning for Infinite Seamless Loop
function initMarquee() {
  const track = document.getElementById("marqueeTrack");
  if (track) {
    const clone = track.cloneNode(true);
    clone.id = "marqueeTrackClone";
    track.parentNode.appendChild(clone);
  }
}

// Project Category Filtering
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 250);
        }
      });
    });
  });
}

// Skill Category Filtering
function initSkillFilters() {
  const skillBtns = document.querySelectorAll(".skill-filter-btn");
  const skillCards = document.querySelectorAll(".skill-category-card");

  skillBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      skillBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-skill-filter");

      skillCards.forEach(card => {
        const cat = card.getAttribute("data-skill-cat");
        if (filter === "all" || cat === filter) {
          card.style.display = "block";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(15px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 200);
        }
      });
    });
  });
}

// Interactive Developer CLI Terminal
function initTerminal() {
  const terminalInput = document.getElementById("terminalInput");
  const terminalOutput = document.getElementById("terminalOutput");
  const cmdPills = document.querySelectorAll(".cmd-pill");

  if (!terminalInput || !terminalOutput) return;

  const terminalCommands = {
    help: `Available commands:
  - <span class="term-cyan">whoami</span>     : Developer summary & core focus
  - <span class="term-cyan">skills</span>     : Complete technology stack overview
  - <span class="term-cyan">projects</span>   : Featured repositories & system highlights
  - <span class="term-cyan">experience</span> : Current AI/ML industry internship
  - <span class="term-cyan">education</span>  : University degree (8.90 CGPA) & CDAC diploma
  - <span class="term-cyan">socials</span>    : Direct LinkedIn & GitHub profile links
  - <span class="term-cyan">contact</span>    : Email address and phone number
  - <span class="term-cyan">clear</span>      : Clear console output`,

    whoami: `<span class="term-green">Pranjal Chirmade</span>
  Full-Stack Software Developer &middot; AI/ML Solutions
  Location: Pune, Maharashtra, India
  Background: B.E. Computer Science (8.90 CGPA) + CDAC PG Diploma in Mobile Computing.
  Focus: Decoupled Web Platforms, RESTful Microservices, Scalable MySQL schemas, and Healthcare AI.`,

    skills: `<span class="term-cyan">=== Technical Competencies ===</span>
  - <span class="term-yellow">Languages</span>: Java, JavaScript (ES6+), TypeScript, Python, C/C++, SQL, HTML5
  - <span class="term-yellow">Frontend</span>: React.js, Next.js, Redux Toolkit, Tailwind CSS, Vite, CSS3
  - <span class="term-yellow">Backend</span>: Node.js, Express.js, Java Spring Boot, REST APIs, Microservices
  - <span class="term-yellow">Databases</span>: MySQL, PostgreSQL, MongoDB, Redis, ACID Transactions
  - <span class="term-yellow">DevOps/Cloud</span>: Docker, Git & GitHub, AWS Basics, Linux/Bash, Postman, Vercel
  - <span class="term-yellow">AI/ML</span>: Machine Learning, Scikit-Learn, Pandas, Health Risk Prediction
  - <span class="term-yellow">Security</span>: JWT, Role-Based Access Control (RBAC), Bcrypt Hashing`,

    projects: `<span class="term-cyan">=== Featured Software Repositories (Public &amp; Private) ===</span>
  1. <span class="term-yellow">DrGodly Telemedicine &amp; Clinical OS</span> [Next.js 16, React 19, FastAPI, HL7 FHIR R4, LiveKit] (🔒 Private)
     Ambient AI SOAP drafting, real-time CDS probabilities &amp; MCI tamper-evident QR e-prescriptions.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/DrGodly" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/DrGodly</a>

  2. <span class="term-yellow">KinGuardian Mobile &amp; Cloud</span> [React Native, Expo, FastAPI, PostgreSQL, Docker] (🔒 Private)
     Internship flagship preventive health &amp; family monitoring platform @ Good Health 24/7.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/Kinguardian1" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/Kinguardian1</a>

  3. <span class="term-yellow">Mindspace FHIR Healthcare Monorepo</span> [Next.js 16, FastAPI, FHIR R4, FastMCP, Redis] (🌐 Public)
     Standardized HL7 FHIR clinical backend with FastMCP server exposing tools directly to AI agents.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/Mindspace" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/Mindspace</a>

  4. <span class="term-yellow">DrGodly Pharmacy Assist</span> [React Native, Expo, TypeScript, Voice AI, CDSCO 2026] (🔒 Private)
     AI-powered clinical counter triage, multilingual Voice SBAR notes &amp; 8 red-flag triage.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/Pharmacy-App-for-DrGodly" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/Pharmacy-App-for-DrGodly</a>

  5. <span class="term-yellow">SteadyAI Platform Monorepo</span> [Next.js 15, Kotlin/Compose, React Native, Airflow, Fastify] (🌐 Public)
     Multi-client health &amp; wellness platform with ETL data pipelines &amp; Python multi-agent system.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/SteadyAI" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/SteadyAI</a>

  6. <span class="term-yellow">SevaHealth AI</span> [Python &amp; AI/ML] (🌐 Public)
     Preventive Healthcare &amp; NCD Early-Warning Platform.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/SevaHealthAI" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/SevaHealthAI</a>

  7. <span class="term-yellow">JobConnect Portal</span> [React, Node, Express, MySQL, JWT] (🌐 Public)
     Full-stack enterprise recruitment application with 3-tier RBAC.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/Jobconnect" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/Jobconnect</a>

  8. <span class="term-yellow">CarCare Station Manager</span> [React, Express, MySQL, Payments] (🌐 Public)
     Automated workshop booking, vehicle tracking, and invoicing.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/Carservicestation" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/Carservicestation</a>

  9. <span class="term-yellow">Shopease E-Commerce</span> [React, Express, MySQL, Bcrypt] (🌐 Public)
     Decoupled online retail engine with transactional stock safety.
     URL: <a href="https://github.com/pranjalchirmade09326-hash/Shopease" target="_blank" class="term-cyan">github.com/pranjalchirmade09326-hash/Shopease</a>`,

    experience: `<span class="term-cyan">=== Professional Experience ===</span>
  - <span class="term-green">Software Engineer Intern (AI/ML)</span> @ Good Health 24/7 (KinGuard)
    Duration: Aug 2026 - Present | Mode: Remote
    Reporting to: Dr. Kalyan Kalwa
    Key Focus: Digital healthcare solutions, early disease risk prediction, feature engineering.`,

    education: `<span class="term-cyan">=== Academic Qualifications ===</span>
  1. <span class="term-yellow">Bachelor of Engineering (B.E.)</span> - Computer Science & Engineering
     North Maharashtra University (NMU), Jalgaon | 2019 - 2023
     Result: <span class="term-green">CGPA 8.90 / 10</span> (First Class with Distinction)

  2. <span class="term-yellow">PG Diploma in Mobile Computing</span>
     Centre for Development of Advanced Computing (C-DAC)
     Result: <span class="term-green">Percentage: 69%</span>
     Focus: Advanced enterprise architectures, Spring Boot, Java, mobile & cloud systems.`,

    socials: `<span class="term-cyan">=== Online Profiles & Code ===</span>
  - <span class="term-yellow">LinkedIn</span>: <a href="https://www.linkedin.com/in/pranjal-chirmade/" target="_blank" class="term-cyan">https://www.linkedin.com/in/pranjal-chirmade/</a>
  - <span class="term-yellow">GitHub</span>: <a href="https://github.com/pranjalchirmade09326-hash" target="_blank" class="term-cyan">https://github.com/pranjalchirmade09326-hash</a>`,

    contact: `<span class="term-cyan">=== Direct Contact Details ===</span>
  - Email : <a href="mailto:pranjalchirmade09326@gmail.com" class="term-cyan">pranjalchirmade09326@gmail.com</a>
  - Phone : <a href="tel:+919270756299" class="term-cyan">+91-9270756299</a>
  - City  : Pune, Maharashtra, India`
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      terminalOutput.innerHTML = "";
      return;
    }

    const commandBlock = document.createElement("div");
    commandBlock.className = "terminal-command-block";
    commandBlock.innerHTML = `
      <div class="terminal-line"><span class="term-cyan">pranjal@portfolio:~$</span> <strong>${rawCmd}</strong></div>
      <div class="terminal-line">${terminalCommands[cmd] || `<span class="term-yellow">Command not recognized: '${rawCmd}'. Type 'help' for available commands.</span>`}</div>
    `;

    terminalOutput.appendChild(commandBlock);
    const body = document.getElementById("terminalBody");
    if (body) {
      body.scrollTop = body.scrollHeight;
    }
  }

  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const val = terminalInput.value;
      terminalInput.value = "";
      executeCommand(val);
    }
  });

  cmdPills.forEach(pill => {
    pill.addEventListener("click", () => {
      const cmd = pill.getAttribute("data-cmd");
      executeCommand(cmd);
    });
  });
}
function initProjectModals() {
  const modal = document.getElementById("projectModal");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  const viewModalBtns = document.querySelectorAll(".view-modal-btn");

  if (!modal || !modalContent) return;

  viewModalBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const projectKey = btn.getAttribute("data-project");
      const data = projectDetails[projectKey];
      if (!data) return;

      modalContent.innerHTML = `
        <h3>${data.title}</h3>
        <p class="modal-subtitle">${data.subtitle}</p>
        <p>${data.tagline}</p>
        
        <h4 class="modal-section-title"><i class="fas fa-layer-group"></i> Architecture & Engineering Highlights</h4>
        <ul class="modal-list">
          ${data.architecture.map(item => `<li><i class="fas fa-check-circle"></i><span>${item}</span></li>`).join("")}
        </ul>

        <h4 class="modal-section-title"><i class="fas fa-microchip"></i> Technology Stack</h4>
        <div class="project-tech-pills" style="margin-bottom: 1.5rem;">
          ${data.techStack.map(t => `<span>${t}</span>`).join("")}
        </div>

        <p><strong>Impact Summary:</strong> ${data.keyHighlights}</p>

        <div class="modal-actions">
          <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            <i class="fab fa-github"></i>
            <span>View Source on GitHub</span>
          </a>
          <button class="btn-secondary" onclick="closeModal()">
            <span>Close Details</span>
          </button>
        </div>
      `;

      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  const closeModal = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "auto";
  };

  window.closeModal = closeModal;

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

// Contact Form Handler
// Contact Form Handler with Backend API & Mailto Fallback
async function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // Try posting to Backend API first
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message })
    });
    if (response.ok) {
      console.log('Message delivered to backend successfully.');
    }
  } catch (err) {
    console.log('Backend not reachable or running in static mode, defaulting to direct email client.');
  }

  // Construct mailto link as secondary guaranteed delivery
  const recipient = "pranjalchirmade09326@gmail.com";
  const emailSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`);
  const emailBody = encodeURIComponent(
    `Hello Pranjal,\n\n${message}\n\n---\nSender: ${name}\nEmail: ${email}`
  );

  const mailtoUrl = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

  // Show Toast
  const toast = document.getElementById("formSuccessToast");
  if (toast) {
    toast.classList.remove("hidden");
  }

  // Trigger default email client
  window.location.href = mailtoUrl;

  // Reset Form
  setTimeout(() => {
    document.getElementById("contactForm").reset();
  }, 1000);
}
window.handleFormSubmit = handleFormSubmit;
