-- =======================================================
-- Pranjal Chirmade - Portfolio Database Schema (PostgreSQL / Neon)
-- =======================================================

-- 1. Contact Inquiries Table
CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    tagline VARCHAR(255),
    description TEXT,
    github_url VARCHAR(255),
    tech_stack VARCHAR(255)
);

-- Seed initial projects if table is empty
INSERT INTO projects (id, title, category, tagline, description, github_url, tech_stack)
VALUES
('pha', 'Personal Health Assistant (PHA)', 'aiml', 'Multi-Turn AI Health Assistant with Structured LLM Prompts & Guardrails', 'Built an AI health assistant that collects user symptoms, answers health queries, and generates clear summaries using structured LLM prompts.', 'https://github.com/pranjalchirmade09326-hash', 'Python, FastAPI, Gemini API, PostgreSQL, React.js'),
('workflow-agent', 'AI Task & Workflow Automation Agent', 'aiml', 'Sequential Multi-Step Task Decomposition & Automated API Execution', 'Created a tool-calling AI agent that breaks down user requests into sequential steps and executes external API calls automatically.', 'https://github.com/pranjalchirmade09326-hash', 'Python, FastAPI, LangChain, Gemini API, REST APIs'),
('rag-qa-agent', 'Multi-Document RAG Q&A Assistant Agent', 'aiml', 'Source-Grounded PDF Q&A Agent with FAISS Vector Search & Memory', 'Built a document Q&A agent using text chunking, vector embeddings, and FAISS similarity search to answer questions from uploaded PDFs.', 'https://github.com/pranjalchirmade09326-hash', 'Python, LangGraph, FAISS, FastAPI, Gemini API'),
('jobconnect', 'Job Portal Web Application', 'fullstack', 'Role-Based Job Listings, Applications & JWT Auth', 'Developed a full-stack job portal supporting job listings, applications, and role-based access for Job Seekers, Employers, and Admins.', 'https://github.com/pranjalchirmade09326-hash/Jobconnect', 'React.js, Node.js, Express.js, MySQL, JWT')
ON CONFLICT (id) DO NOTHING;
