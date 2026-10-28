export const portfolioData = {
  profile: {
    name: "Pranjal Chirmade",
    role: "Software Developer · Full-Stack & AI/ML Solutions",
    email: "pranjalchirmade09326@gmail.com",
    phone: "+91-9270756299",
    location: "Pune, Maharashtra, India",
    languages: "English, Hindi, Marathi",
    githubUrl: "https://github.com/pranjalchirmade09326-hash",
    linkedinUrl: "https://www.linkedin.com/in/pranjal-chirmade/",
    resumePath: "/assets/resume-preview.jpg"
  },
  stats: [
    { number: "4+", label: "Production Repositories" },
    { number: "8.90", label: "B.E. Computer Science CGPA" },
    { number: "CDAC", label: "PG Diploma in Mobile Computing" },
    { number: "AI/ML", label: "Good Health 24/7 Intern" }
  ],
  experience: {
    role: "Software Engineer Intern (AI/ML)",
    company: "Good Health 24/7 · KinGuard",
    period: "Aug 2026 – Present",
    mode: "Remote",
    badge: "Active Internship",
    reporting: "Reporting to Dr. Kalyan Kalwa",
    bullets: [
      "Collaborating directly with the engineering and product team on core KinGuard initiatives and digital healthcare milestones.",
      "Contributing to accessible, intelligent healthcare solutions designed for early preventive screening, patient monitoring, and risk workflows.",
      "Integrating and optimizing data pipelines, frontend components, and backend API interactions for healthcare decision-support tools."
    ],
    tags: ["AI/ML Solutions", "Healthcare Tech", "Python", "REST APIs", "Data Analysis", "Cross-functional Collaboration"]
  },
  projects: [
    {
      id: "sevahealth",
      title: "SevaHealth AI",
      category: "aiml",
      type: "AI-Native Healthcare",
      tagline: "Preventive Healthcare & NCD Early-Warning Platform",
      description: "An AI-assisted preventive healthcare platform built to detect early Non-Communicable Disease (NCD) risks, explain contributing risk factors, and empower citizens and clinicians with actionable care planning.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/SevaHealthAI",
      features: [
        "Integrated NCD screening and early health warning assessment",
        "Role-tailored dashboards for citizens, clinicians, and health administrators",
        "Explainable AI risk factor breakdowns with personalized lifestyle care plans"
      ],
      techStack: ["Python", "AI/ML", "Predictive Models", "REST APIs", "Preventive Healthcare"],
      architecture: [
        "Integrated screening and early risk assessment for Non-Communicable Diseases (NCDs) including hypertension and diabetes.",
        "Explainable AI engine breaking down contributing risk factors into actionable insights for patients and medical staff.",
        "Multi-persona dashboards designed for citizens, healthcare workers, clinicians, and public health administrators.",
        "Care plan generation integrating lifestyle adjustments, checkup schedules, and nutrition guidelines."
      ]
    },
    {
      id: "jobconnect",
      title: "JobConnect Portal",
      category: "fullstack",
      type: "Full-Stack Web App",
      tagline: "Role-Based Hiring & Career Application Platform",
      description: "A comprehensive hiring portal connecting job seekers, employers, and administrators. Engineered with modular REST APIs, secure JWT authentication, and interactive applicant tracking.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Jobconnect",
      features: [
        "Multi-tier Role-Based Access Control (Job Seeker, Employer, Admin)",
        "Dynamic job posting, resume submissions, and applicant status pipelines",
        "Real-time keyword search, salary filters, and location indexing"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "CRUD"],
      architecture: [
        "Role-Based Access Control (RBAC) securely separating Job Seekers, Employers, and System Admins with JWT tokens.",
        "Comprehensive job lifecycle: drafting openings, salary ranges, location parameters, and applicant tracking status pipelines.",
        "Job application management supporting resume uploads and status review pipelines.",
        "High-speed indexed search and dynamic filtering by keywords and experience levels."
      ]
    },
    {
      id: "carcare",
      title: "CarCare Station Manager",
      category: "systems",
      type: "Enterprise Service Management",
      tagline: "Automated Vehicle Booking & Live Status Tracking",
      description: "An end-to-end management platform designed for automotive service centers. Streamlines appointment scheduling, mechanic bay allocation, live vehicle maintenance status, and payment tracking.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Carservicestation",
      features: [
        "Vehicle intake, job card creation, and stage-by-stage service tracking",
        "3-Tier authorization (Vehicle Owner, Service Admin, Super Admin)",
        "Automated notification alerts, invoice generation & payment integration"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "Payments"],
      architecture: [
        "End-to-end service appointment lifecycle: booking slot availability, vehicle inspection, job card generation, and mechanic bay allocation.",
        "Stage-by-stage vehicle tracking: Received, Diagnostics, In-Progress, Ready for Pickup.",
        "Three-tier user permissions: Vehicle Owners, Workshop Admins, and Super Admins.",
        "Billing, parts replacement logging, automated invoice generation, and integrated payments."
      ]
    },
    {
      id: "shopease",
      title: "Shopease E-Commerce",
      category: "fullstack",
      type: "Full-Stack E-Commerce",
      tagline: "High-Performance Decoupled Online Store",
      description: "A scalable online retail platform with a decoupled React SPA frontend and an Express.js API backend. Implements ACID transactional stock handling, shopping cart state, and order lifecycle management.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Shopease",
      features: [
        "Dynamic product catalog with category sorting & inventory counts",
        "Secure authentication with bcrypt password hashing & JWT tokens",
        "Cart management, order histories, checkout flow & payment gateway integration"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MySQL", "Bcrypt", "JWT"],
      architecture: [
        "Decoupled React Single Page Application (SPA) frontend interacting with structured Express.js REST endpoints.",
        "ACID-compliant MySQL transactional order handling: preventing inventory overselling through row-level locking.",
        "Secure authentication suite: Bcrypt salted password hashing with stateless JSON Web Tokens.",
        "Rich shopping cart state management, product catalog filtering, category navigation, and checkout flow."
      ]
    }
  ],
  education: [
    {
      period: "2019 – 2023",
      degree: "Bachelor of Engineering (B.E.)",
      major: "Computer Science & Engineering",
      institution: "North Maharashtra University (NMU), Jalgaon",
      grade: "CGPA: 8.90 / 10",
      gradeLabel: "First Class with Distinction",
      description: "Focused on Object-Oriented Software Design, Database Management Systems, Computer Networks, and Full-Stack Engineering."
    },
    {
      period: "Post Graduate",
      degree: "PG Diploma in Mobile Computing",
      major: "Advanced Computing & Mobile Systems",
      institution: "Centre for Development of Advanced Computing (C-DAC)",
      grade: "Government of India Initiative",
      gradeLabel: "Premier CDAC Program",
      description: "Intensive, industry-standard professional program covering enterprise Java, Spring Boot, modern JavaScript, web architectures, and scalable cloud backend services."
    }
  ]
};
