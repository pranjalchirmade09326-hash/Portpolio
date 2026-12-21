export const portfolioData = {
  profile: {
    name: "Pranjal Chirmade",
    role: "Agentic AI Developer | AI & Full-Stack Software Engineer",
    summary: "Software Engineer with hands-on experience in Python, FastAPI, LLM workflows, and full-stack development. Seeking an Agentic AI Developer role to build reliable multi-step AI agents, tool-calling pipelines, and RAG systems backed by clean, production-ready APIs.",
    email: "pranjalchirmade09326@gmail.com",
    phone: "+91-9270756299",
    location: "Pune, Maharashtra, India",
    languages: "English, Hindi, Marathi",
    githubUrl: "https://github.com/pranjalchirmade09326-hash",
    linkedinUrl: "https://www.linkedin.com/in/pranjal-chirmade/",
    resumePath: "/resume"
  },
  stats: [
    { number: "10+", label: "AI Agent & Full-Stack Projects" },
    { number: "8.90", label: "B.E. Computer Science CGPA" },
    { number: "C-DAC", label: "PG-DMC (Aug 2025 – Feb 2026)" },
    { number: "AI Dev", label: "Good Health 24/7 (Remote)" }
  ],
  experience: {
    role: "AI Developer",
    company: "Good Health 24/7",
    period: "Aug 2026 – Present",
    mode: "Remote",
    badge: "Active AI Developer",
    reporting: "Healthcare AI & FastAPI Backend",
    bullets: [
      "Develop and maintain AI-assisted healthcare application features and backend services in Python and FastAPI.",
      "Build, debug, and stabilize automated video-intake workflows, fixing runtime errors and handling edge cases.",
      "Review system gaps, resolve API integration blockers, and improve response reliability across core user flows.",
      "Collaborate with developers during sprint reviews to test updates, refine prompts, and ship product improvements."
    ],
    tags: ["Agentic AI", "Python", "FastAPI", "LLM Workflows", "Prompt Engineering", "Video-Intake", "REST APIs", "Healthcare Tech"]
  },
  projects: [
    {
      id: "pha",
      title: "Personal Health Assistant (PHA)",
      category: "aiml",
      visibility: "public",
      type: "Agentic AI Healthcare Assistant",
      tagline: "Multi-Turn AI Health Assistant with Structured LLM Prompts & Guardrails",
      description: "Built an AI health assistant that collects user symptoms, answers health queries, and generates clear summaries using structured LLM prompts, backed by FastAPI and PostgreSQL.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash",
      features: [
        "Collects user symptoms, answers health queries, and generates clear summaries using structured LLM prompts",
        "Integrated FastAPI endpoints with PostgreSQL storage and input validation to maintain context across multi-turn conversations",
        "Added prompt guardrails and fallback responses to keep guidance accurate and prevent off-topic outputs"
      ],
      techStack: ["Python", "FastAPI", "Gemini API", "PostgreSQL", "React.js"],
      architecture: [
        "Structured LLM prompt pipeline using Gemini API for symptom intake and clinical-style summary generation.",
        "FastAPI backend with strict Pydantic input validation and PostgreSQL persistence for multi-turn conversation context.",
        "Safety layer implementing prompt guardrails and deterministic fallback responses to prevent off-topic outputs."
      ]
    },
    {
      id: "workflow-agent",
      title: "AI Task & Workflow Automation Agent",
      category: "aiml",
      visibility: "public",
      type: "Tool-Calling AI Agent",
      tagline: "Sequential Multi-Step Task Decomposition & Automated API Execution",
      description: "Created a tool-calling AI agent that breaks down user requests into sequential steps and executes external API calls automatically with structured JSON parsing and retry logic.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash",
      features: [
        "Tool-calling AI agent that breaks down user requests into sequential steps and executes external API calls automatically",
        "Implemented structured JSON output parsing, retry logic, and step-by-step execution logs for reliable debugging"
      ],
      techStack: ["Python", "FastAPI", "LangChain", "Gemini API", "REST APIs"],
      architecture: [
        "LangChain + Gemini API planner decomposing natural-language requests into ordered tool-calling steps.",
        "Structured JSON output parser with automatic retry policies for resilient external REST API execution.",
        "Step-by-step execution trace logs exposed through FastAPI for transparent debugging and observability."
      ]
    },
    {
      id: "rag-qa-agent",
      title: "Multi-Document RAG Q&A Assistant Agent",
      category: "aiml",
      visibility: "public",
      type: "Retrieval-Augmented Generation (RAG) Agent",
      tagline: "Source-Grounded PDF Q&A Agent with FAISS Vector Search & Memory",
      description: "Built a document Q&A agent using text chunking, vector embeddings, and FAISS similarity search to answer questions from uploaded PDFs with conversation memory and hallucination checks.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash",
      features: [
        "Document Q&A agent using text chunking, vector embeddings, and similarity search to answer questions from uploaded PDFs",
        "Added conversation memory and source-grounded response checks to minimize hallucinations and improve answer accuracy"
      ],
      techStack: ["Python", "LangGraph", "FAISS", "FastAPI", "Gemini API"],
      architecture: [
        "PDF ingestion pipeline performing semantic text chunking, embedding generation, and FAISS vector indexing.",
        "LangGraph stateful agent workflow combining multi-turn conversation memory with retrieved document context.",
        "Source-grounded verification step ensuring responses cite retrieved chunks and minimize hallucinations."
      ]
    },
    {
      id: "drgodly",
      title: "DrGodly Telemedicine & Clinical OS",
      category: "aiml",
      visibility: "private",
      type: "AI-Native Clinical Operating System",
      tagline: "Ambient AI Consultations, WebRTC Telehealth & HL7 FHIR R4 Core",
      description: "An enterprise-grade, AI-Native Telemedicine and Clinical Operating System designed to eliminate physician documentation burden, prevent diagnostic errors, and provide seamless chronic care. Unites ambient AI transcription, live clinical decision support (CDS), WebRTC teleconsultation, and an HL7 FHIR R4 clinical data repository.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/DrGodly",
      features: [
        "3-Panel Doctor Cockpit: Live WebRTC video, medical dossier, and real-time CDS diagnostic probabilities",
        "Ambient AI synthesis: Real-time SOAP notes and MCI e-prescriptions with SHA-256 tamper-evident QR code",
        "Interactive AI Intake Studio with 1-10 visual pain slider and FastMCP OCR biomarker extraction",
        "Full HL7 FHIR R4 interoperability and Ayushman Bharat Digital Mission (ABDM / ABHA) synchronization"
      ],
      techStack: ["Next.js 16", "React 19", "FastAPI", "Python", "HL7 FHIR R4", "LiveKit WebRTC", "Prisma", "PostgreSQL", "Tailwind CSS", "FastMCP"],
      architecture: [
        "Next.js 16 App Router & React 19 frontend paired with LiveKit SFU for low-latency encrypted WebRTC audio/video consultations.",
        "Ambient clinical transcription engine listening during telehealth encounters and synthesizing structured SOAP notes automatically.",
        "FastAPI & PostgreSQL backend implementing HL7 FHIR R4 clinical data resources (Patient, Encounter, Condition, MedicationRequest).",
        "Tamper-evident e-prescription generator stamping MCI registration credentials, cryptographic SHA-256 hashes, and verification QR codes.",
        "Ayushman Bharat Digital Mission (ABDM) compliance enabling national health locker discovery and ABHA patient linkage."
      ]
    },
    {
      id: "kinguardian",
      title: "KinGuardian Mobile & Cloud",
      category: "mobile",
      visibility: "private",
      type: "AI Healthcare & Family Monitoring",
      tagline: "Clinical Risk Engine, Family Telemetry & Preventive Health Platform",
      description: "Flagship healthcare platform developed at Good Health 24/7 (KinGuard). Built with React Native (Expo) and a containerized FastAPI backend to power accessible early preventive screening, family health vital tracking, and automated clinical risk escalation workflows.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Kinguardian1",
      features: [
        "Cross-platform React Native (Expo) mobile interface with optimized biometric data dashboards",
        "FastAPI / Python 3.12 high-throughput backend containerized with PostgreSQL 16 on Docker",
        "Continuous vitals telemetry tracking (Blood Pressure, HbA1c, SpO2, Heart Rate, Activity)",
        "Automated clinical risk stratification and family health notification pipelines"
      ],
      techStack: ["React Native", "Expo", "FastAPI", "Python 3.12", "PostgreSQL 16", "Docker", "REST APIs", "Health Analytics"],
      architecture: [
        "Decoupled React Native mobile client utilizing Expo modules and responsive biometric telemetry cards.",
        "Containerized FastAPI microservices running in Docker with isolated PostgreSQL 16 database storage.",
        "Automated risk scoring pipeline identifying physiological anomalies and escalating high-risk patterns to clinicians.",
        "Extensive E2E functional test coverage and secure token-based user authentication."
      ]
    },
    {
      id: "mindspace",
      title: "Mindspace FHIR Healthcare Monorepo",
      category: "aiml",
      visibility: "public",
      type: "HL7 FHIR R4 & AI Agent Platform",
      tagline: "Standardized Clinical Data Infrastructure & FastMCP AI Tooling",
      description: "An enterprise healthcare monorepo uniting a Next.js 16 telemedicine frontend with an asynchronous HL7 FHIR R4 clinical backend, GraphQL API gateway, and FastMCP server exposing FHIR tools directly to autonomous AI agents.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Mindspace",
      features: [
        "Core FHIR R4 REST API data layer (FastAPI, SQLAlchemy 2.0 async, asyncpg, PostgreSQL)",
        "FastMCP server exposing FHIR tools and clinical data query capabilities directly to AI agents",
        "API Gateway middleware with JWT/RBAC authorization, token bucket rate-limiting, and Redis caching",
        "Next.js 16 App Router UI with React 19, Tailwind CSS v4, and Prisma ORM integration"
      ],
      techStack: ["Next.js 16", "React 19", "FastAPI", "Python", "HL7 FHIR R4", "FastMCP", "PostgreSQL", "Redis", "Docker"],
      architecture: [
        "Clean monorepo architecture: fhir-server (core REST layer), fhir-gql (GraphQL gateway), fhir-mcp (AI tool server), and frontend (Next.js 16).",
        "Standardized FHIR R4 resource definitions ensuring seamless EHR compatibility and compliance with international healthcare protocols.",
        "FastMCP server implementation empowering LLM-driven agents to retrieve patient vitals, conditions, and observations securely.",
        "Dual-database Docker topology: PostgreSQL 15 & Redis for backend services + PostgreSQL 16 for frontend persistence."
      ]
    },
    {
      id: "pharmacy-assist",
      title: "DrGodly Pharmacy Assist",
      category: "mobile",
      visibility: "private",
      type: "Clinical Intake & Triage Mobile App",
      tagline: "AI Counter Triage, CDSCO 2026 Compliance & Multilingual Voice SBAR",
      description: "Mobile-first healthcare platform transforming retail pharmacy counters into intelligent clinical triage stations. Features CDSCO 2026 formulary compliance, NMC 2020 Telemedicine guidelines, and DPDP Act 2023 privacy guardrails across 4 distinct user roles.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Pharmacy-App-for-DrGodly",
      features: [
        "Multilingual Voice AI intake converting patient speech (Hindi, Marathi, English, etc.) into structured SBAR clinical notes",
        "Deterministic CDSCO 2026 formulary compliance engine blocking Schedule H/H1 antibiotic dispensing without doctor prescription",
        "8 critical clinical red-flag triage filters with 1-click teleconsultation routing to Registered Medical Practitioners",
        "Role-based workflows tailored for Pharmacists, Patients, Clinicians, and Medicine Delivery partners"
      ],
      techStack: ["React Native", "Expo", "TypeScript", "Tailwind CSS", "Voice AI", "SBAR Protocol", "REST APIs"],
      architecture: [
        "Cross-platform Expo/React Native mobile application optimized for Indian retail chemists and walk-in patients.",
        "Deterministic clinical safety rules preventing autonomous AI drug prescribing while strictly adhering to Indian CDSCO guidelines.",
        "Voice-to-SBAR translation pipeline structuring unstructured vernacular symptoms into standard medical dossiers.",
        "Integrated tele-referral bridge connecting retail counters directly to verified doctors for real-time prescription generation."
      ]
    },
    {
      id: "steadyai",
      title: "SteadyAI Platform Monorepo",
      category: "fullstack",
      visibility: "public",
      type: "Multi-App Health & Wellness Monorepo",
      tagline: "Next.js 15 Web, Native Android, Cross-Platform Mobile & AI Pipelines",
      description: "A comprehensive modular health and wellness AI platform structured as a multi-client monorepo. Integrates a Next.js 15 web application, native Android app in Kotlin/Compose, React Native mobile app, Fastify TypeScript backend, and Apache Airflow ETL pipelines.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/SteadyAI",
      features: [
        "Multi-client frontends: Next.js 15 Web (Admins/Coaches), Native Android (Kotlin + Jetpack Compose), React Native (Expo)",
        "Fastify TypeScript high-concurrency API backend with Prisma ORM and automated migrations",
        "Apache Airflow ETL data pipeline orchestrating health data ingestion and transformation",
        "Python-based multi-agent intelligence service and DigitalOcean Caddy SSL deployment automation"
      ],
      techStack: ["Next.js 15", "TypeScript", "Kotlin", "Jetpack Compose", "React Native", "Fastify", "Prisma", "Apache Airflow", "Docker"],
      architecture: [
        "Monorepo architecture separating client applications (Web, Android, Mobile), core Fastify backend, and AI/ETL services.",
        "Native Android client utilizing modern Kotlin Coroutines, StateFlow, and Jetpack Compose declarative UI.",
        "ETL pipelines orchestrated via Apache Airflow to process and aggregate fitness, nutrition, and wellness signals.",
        "Robust production deployment runbook with Caddy reverse proxy, automated SSL, and Dockerized microservices."
      ]
    },
    {
      id: "sevahealth",
      title: "SevaHealth AI",
      category: "aiml",
      visibility: "public",
      type: "AI-Native Healthcare Platform",
      tagline: "Preventive Healthcare & NCD Early-Warning Decision Intelligence",
      description: "An AI-assisted preventive healthcare platform built for the Seva First Innovation Challenge. Detects silent progression of Non-Communicable Diseases (NCDs), explains physiological risk factors, and delivers personalized preventive lifestyle medicine interventions.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/SevaHealthAI",
      features: [
        "Integrated NCD screening and early health warning assessment for diabetes and hypertension",
        "Role-tailored dashboards for citizens, clinicians, and public health administrators",
        "Explainable AI risk factor breakdowns with personalized nutrition, checkup, and care plans",
        "8-stage core intelligence loop: Screen, Understand, Risk Stratify, Predict, Intervene, Monitor, Escalate, Measure"
      ],
      techStack: ["Python", "AI/ML", "Predictive Models", "REST APIs", "Scikit-Learn", "Preventive Healthcare"],
      architecture: [
        "Integrated screening and early risk assessment for Non-Communicable Diseases (NCDs) including hypertension and diabetes.",
        "Explainable AI engine breaking down contributing risk factors into actionable insights for patients and medical staff.",
        "Multi-persona dashboards designed for citizens, healthcare workers, clinicians, and public health administrators.",
        "Care plan generation integrating lifestyle adjustments, checkup schedules, and nutrition guidelines."
      ]
    },
    {
      id: "jobconnect",
      title: "Job Portal Web Application",
      category: "fullstack",
      visibility: "public",
      type: "Full-Stack Recruitment Platform",
      tagline: "Role-Based Job Listings, Applications & JWT Auth",
      description: "Developed a full-stack job portal supporting job listings, applications, and role-based access for Job Seekers, Employers, and Admins with RESTful CRUD APIs and JWT authentication.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Jobconnect",
      features: [
        "Supports job listings, applications, and role-based access for Job Seekers, Employers, and Admins",
        "Implemented RESTful CRUD APIs, search and filtering, and JWT authentication tested end-to-end with Postman"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT"],
      architecture: [
        "Role-Based Access Control (RBAC) separating Job Seekers, Employers, and Admins with JWT tokens.",
        "RESTful CRUD APIs for job postings, resume submissions, and applicant status pipelines.",
        "High-speed MySQL search and dynamic filtering tested end-to-end with Postman."
      ]
    },
    {
      id: "carcare",
      title: "CarCare Station Manager",
      category: "systems",
      visibility: "public",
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
      visibility: "public",
      type: "Full-Stack E-Commerce Platform",
      tagline: "High-Performance Decoupled Online Store with ACID Stock Safety",
      description: "A scalable online retail platform with a decoupled React SPA frontend and an Express.js API backend. Implements ACID transactional stock handling, shopping cart state, and order lifecycle management.",
      githubUrl: "https://github.com/pranjalchirmade09326-hash/Shopease",
      features: [
        "Dynamic product catalog with category sorting & inventory counts",
        "Secure authentication with bcrypt password hashing & JWT tokens",
        "ACID MySQL transactional order handling with row-level locking",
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
      period: "Aug 2025 – Feb 2026",
      degree: "Post Graduate Diploma in Mobile Computing (PG-DMC)",
      major: "Advanced Computing & Mobile Systems",
      institution: "Centre for Development of Advanced Computing (C-DAC)",
      grade: "Percentage: 69%",
      gradeLabel: "First Class",
      description: "Intensive, industry-standard professional program covering enterprise Java, Spring Boot, modern JavaScript, web architectures, and scalable cloud backend services."
    },
    {
      period: "Verified",
      degree: "Google AI / Generative AI Certification",
      major: "Generative AI, LLMs & Prompt Engineering",
      institution: "Google",
      grade: "Certified",
      gradeLabel: "Google",
      description: "Completed Google AI / Generative AI Certification covering large language models, prompt engineering, and applied generative AI workflows."
    },
    {
      period: "Nov 2026",
      degree: "AI Tools & Claude Workshop",
      major: "AI Workplace Productivity & Prompt Engineering",
      institution: "be10X",
      grade: "Verified Certificate",
      gradeLabel: "Certified",
      certificateImage: "/assets/be10x-certificate.jpg",
      description: "Completed the AI Tools Workshop by be10X, gaining practical skills in leveraging AI for workplace productivity. Learned how to create presentations, analyze data, and write/debug code efficiently using AI tools and ChatGPT to improve speed and productivity."
    }
  ]
};
