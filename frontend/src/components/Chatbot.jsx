'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function Chatbot({ profile, projects = [], experience, education = [], stats = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const cleanPhone = (profile?.phone || '+91-9270756299').replace(/[^0-9]/g, '');

  const quickPrompts = [
    { label: "📞 How to Contact / Hire?", query: "How can I contact or hire Pranjal?" },
    { label: "🤖 AI & LLM Skills", query: "What are your AI and LLM developer skills?" },
    { label: "💼 Good Health 24/7 Experience", query: "Tell me about your experience at Good Health 24/7" },
    { label: "🚀 Top Projects", query: "What projects have you built?" },
    { label: "🎓 be10X Certification", query: "Tell me about your be10X AI Tools certification" },
    { label: "👋 Who is Pranjal?", query: "Who is Pranjal Chirmade?" }
  ];

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi there! 👋 I am **Pranjal's AI Assistant**.\n\nAsk me anything about his **Agentic AI & LLM skills**, **Good Health 24/7 experience**, **projects**, **Google AI & C-DAC certifications**, or how to **contact & hire him directly**!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      showQuickChips: true,
      isContact: false
    }
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const widgetRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0);
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen, messages]);

  // Handle outside click to close
  useEffect(() => {
    function handleClickOutside(event) {
      if (widgetRef.current && !widgetRef.current.contains(event.target)) {
        // keep open if clicked inside
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Escape key closes modal
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Open chatbot from Navbar "AI Chatbot" section link
  useEffect(() => {
    const openHandler = () => setIsOpen(true);
    window.addEventListener('open-chatbot', openHandler);
    return () => window.removeEventListener('open-chatbot', openHandler);
  }, []);

  const generateBotResponse = (userQuery) => {
    const q = userQuery.toLowerCase().trim();

    // 1. Contact / Hiring Intent
    const contactKeywords = [
      'contact', 'hire', 'hiring', 'reach', 'connect', 'email', 'mail', 'phone', 
      'call', 'number', 'whatsapp', 'mobile', 'linkedin', 'talk', 'chat', 
      'interview', 'freelance', 'opportunity', 'resume', 'cv', 'sampark', 'baat', 
      'milna', 'message', 'touch', 'get in touch', 'available', 'job'
    ];
    if (contactKeywords.some(kw => q.includes(kw))) {
      return {
        text: `You can reach and connect with **Pranjal Chirmade** directly through any of these options below. He is currently **available for Full-Time AI Developer & Software Developer roles** and typically responds within a few hours!`,
        isContact: true,
        showQuickChips: false
      };
    }

    // 2. be10X Certification / Credentials Intent
    if (q.includes('be10x') || q.includes('claude workshop') || (q.includes('certif') && (q.includes('ai') || q.includes('recent') || q.includes('new')))) {
      return {
        text: `🎓 **AI Tools & Claude Workshop Certification**\n\n• **Organization**: be10X (Verified Certificate issued on November 15th, 2026)\n• **Recipient**: Pranjal Chirmade\n• **Core Capabilities Learned**:\n  - Create presentations using AI in under 5 minutes\n  - Analyse complex data using AI in under 30 minutes\n  - Code and debug software using AI & ChatGPT in under 10 minutes\n• **Practical Impact**: Gained hands-on skills in leveraging workplace AI tools, rapid prototyping, prompt engineering, and high-productivity workflows.\n\nYou can also click **"View Certificate"** in the Education & Credentials section of this portfolio to view the official verified credential!`,
        isContact: false,
        showQuickChips: true
      };
    }

    // 3. AI & LLM Skills Intent
    if (q.includes('ai') || q.includes('llm') || q.includes('prompt') || q.includes('agent') || q.includes('gemini') || q.includes('claude') || q.includes('gpt') || q.includes('machine learning') || q.includes('ml')) {
      return {
        text: `🤖 **Pranjal's AI & LLM Capabilities**:\n\n• **LLM & Agents**: Solid understanding of LLM fundamentals, prompt engineering, zero/few-shot reasoning, and autonomous AI-agent workflows.\n• **APIs & Tool Calling**: Hands-on experience with Gemini API (working knowledge), FastMCP server integration for clinical tools, and REST API orchestration.\n• **Healthcare AI Workflows**: Implemented and debugged automated video-intake pipelines and AI-assisted healthcare services in Python & FastAPI.\n• **Python & Frameworks**: Python 3.12, FastAPI async microservices, Scikit-Learn, Pandas, and Dockerized microservice deployments.\n• **Certified**: Completed the **be10X AI Tools & Claude Workshop** for high-efficiency AI development.`,
        isContact: false,
        showQuickChips: true
      };
    }

    // 4. Experience / KinGuard / Good Health 24/7 Intent
    if (q.includes('kinguard') || q.includes('good health') || q.includes('experience') || q.includes('intern') || q.includes('work') || q.includes('current role')) {
      return {
        text: `💼 **Professional Experience**:\n\n**AI Developer** @ **Good Health 24/7**\n*Aug 2026 – Present | Remote*\n\n• **AI Healthcare Features**: Developing and maintaining AI-assisted healthcare application features and backend services in Python and FastAPI.\n• **Video-Intake Workflows**: Building, debugging, and stabilizing automated video-intake workflows, fixing runtime errors and handling edge cases.\n• **API Reliability**: Reviewing system gaps, resolving API integration blockers, and improving response reliability across core user flows.\n• **Sprint Collaboration**: Collaborating with developers during sprint reviews to test updates, refine prompts, and ship product improvements.`,
        isContact: false,
        showQuickChips: true
      };
    }

    // 5. Projects Intent (All 9 GitHub Repos, KinGuardian-2 excluded)
    if (q.includes('project') || q.includes('projects') || q.includes('github') || q.includes('repo') || q.includes('drgodly') || q.includes('steadyai') || q.includes('mindspace')) {
      return {
        text: `🚀 **Pranjal's 9 Featured Repositories** (All active on GitHub):\n\n1. **DrGodly Telemedicine**: AI-Native Clinical OS with WebRTC live consults, ambient SOAP notes & HL7 FHIR R4.\n2. **KinGuardian (Kinguardian1)**: Mobile & Cloud Healthcare Platform (React Native, FastAPI, PostgreSQL, Docker).\n3. **Mindspace Monorepo**: Enterprise HL7 FHIR R4 backend with FastMCP server exposing tools to AI agents.\n4. **DrGodly Pharmacy Assist**: Multilingual Voice AI intake & CDSCO 2026 compliant clinical triage app.\n5. **SteadyAI Platform**: Multi-app monorepo with Next.js 15, Kotlin/Jetpack Compose Android, and Fastify.\n6. **SevaHealth AI**: Early-warning decision intelligence for chronic Non-Communicable Diseases (NCDs).\n7. **JobConnect Portal**: Full-stack recruitment portal with RBAC & applicant tracking (React + Express + MySQL).\n8. **CarCare Station**: Automotive service management with booking slots & live job-card status.\n9. **Shopease E-Commerce**: High-performance retail store with ACID transactional inventory locking.\n\n*(Note: KinGuardian-2 is excluded per portfolio specs).*`,
        isContact: false,
        showQuickChips: true
      };
    }

    // 6. Education Intent
    if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('degree') || q.includes('cgpa') || q.includes('marks') || q.includes('cdac') || q.includes('nmu') || q.includes('b.e') || q.includes('be')) {
      return {
        text: `🎓 **Academic Background & Qualifications**:\n\n1. **Bachelor of Engineering (B.E.) in Computer Science & Engineering**\n   • North Maharashtra University (NMU), Jalgaon (2019–2023)\n   • **CGPA**: 8.90 / 10 (**First Class with Distinction**)\n\n2. **PG Diploma in Mobile Computing**\n   • Centre for Development of Advanced Computing (C-DAC)\n   • Grade: **First Class (69%)**\n   • Focus: Enterprise Java, Spring Boot, Web Architecture & Cloud Systems\n\n3. **AI Tools & Claude Workshop**\n   • Certified by **be10X** (Nov 15, 2026)`,
        isContact: false,
        showQuickChips: true
      };
    }

    // 7. Tech Stack / Full-Stack Intent
    if (q.includes('tech') || q.includes('stack') || q.includes('language') || q.includes('frontend') || q.includes('backend') || q.includes('database') || q.includes('framework') || q.includes('python') || q.includes('react') || q.includes('java')) {
      return {
        text: `💻 **Full-Stack & AI Tech Stack**:\n\n• **AI & LLM**: Prompt Engineering, AI Agents, Gemini API, Claude & ChatGPT AI Tools, Video-Intake pipelines\n• **Languages**: Python, JavaScript (ES6+), TypeScript, Java (Core & OOP), SQL\n• **Frontend**: React.js, Next.js, React Native (Expo), Tailwind CSS, Vite\n• **Backend & APIs**: FastAPI, Node.js, Express.js, Java Spring Boot, RESTful APIs, FastMCP\n• **Databases**: PostgreSQL, MySQL, MongoDB, Redis, ACID Transactions\n• **Cloud & DevOps**: Docker, Git/GitHub, Swagger/OpenAPI, Linux CLI, Vercel`,
        isContact: false,
        showQuickChips: true
      };
    }

    // 8. Who is Pranjal / Bio
    if (q.includes('who') || q.includes('about') || q.includes('pranjal') || q.includes('intro') || q.includes('summary')) {
      return {
        text: `👋 **About Pranjal Chirmade**:\n\nPranjal is an **AI Developer and Full-Stack Developer** based in Pune, India. He holds a **B.E. in Computer Science (8.90 CGPA Distinction)** and a **PG Diploma from C-DAC**.\n\nHe is currently working as an **AI Developer** at **Good Health 24/7**, building AI-assisted healthcare features, automated video-intake pipelines, and high-performance backend systems with Python, FastAPI, LangChain, LangGraph, React/Next.js, and PostgreSQL.\n\nHe is fluent in **English, Hindi, and Marathi** and is available for full-time opportunities!`,
        isContact: false,
        showQuickChips: true
      };
    }

    // 9. Greeting / Casual
    if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('namaste') || q.includes('kaise') || q.includes('kya haal')) {
      return {
        text: `Hello! Great to meet you! 😊 I can answer any questions about Pranjal's **Agentic AI developer skills**, **Good Health 24/7 experience**, **projects**, or provide **instant contact details** so you can connect with him. What would you like to explore?`,
        isContact: false,
        showQuickChips: true
      };
    }

    // Default Fallback
    return {
      text: `Thanks for asking! I can help you with details about:\n\n• **AI Developer & LLM Skills** (FastAPI, Prompt Engineering, Agents, Gemini API)\n• **Work at Good Health 24/7** (Python/FastAPI & automated video-intake workflows)\n• **9 Featured GitHub Projects** (DrGodly, Mindspace, SteadyAI, etc.)\n• **be10X AI Tools Certification & C-DAC / NMU Education**\n• **Contact & Hiring Information**\n\nFeel free to choose a topic or ask anything specific!`,
      isContact: false,
      showQuickChips: true
    };
  };

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botResponse.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isContact: botResponse.isContact,
        showQuickChips: botResponse.showQuickChips
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const scrollToContactForm = () => {
    setIsOpen(false);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = contactSection.querySelector('input[name="name"], input#name');
        if (input) input.focus();
      }, 500);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        text: "Chat cleared! How can I assist you with Pranjal's portfolio today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showQuickChips: true,
        isContact: false
      }
    ]);
  };

  // Helper to format bot markdown text with simple bold and bullet points
  const formatMessageText = (txt) => {
    const lines = txt.split('\n');
    return lines.map((line, lIdx) => {
      // parse bold **text**
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const renderedLine = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={pIdx}>{part.slice(1, -1)}</em>;
        }
        return part;
      });

      return (
        <React.Fragment key={lIdx}>
          {renderedLine}
          {lIdx < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <div className="ai-chatbot-widget" ref={widgetRef} aria-label="AI Portfolio Assistant">
      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="ai-chatbot-window glass-card" role="dialog" aria-modal="true">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-profile">
              <div className="chatbot-avatar">
                <i className="fas fa-robot"></i>
                <span className="online-dot" title="Active & Ready"></span>
              </div>
              <div className="chatbot-header-info">
                <div className="chatbot-header-title">
                  <h4>Pranjal AI Assistant</h4>
                  <span className="ai-model-tag">AI Powered</span>
                </div>
                <p className="chatbot-header-subtitle">
                  <span className="pulse-dot-green"></span> Ask about AI skills, projects or contact
                </p>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button 
                className="chatbot-header-btn" 
                onClick={clearChat} 
                title="Restart conversation"
                type="button"
              >
                <i className="fas fa-redo-alt"></i>
              </button>
              <button 
                className="chatbot-header-btn" 
                onClick={() => setIsOpen(false)} 
                title="Close Assistant"
                type="button"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="chatbot-messages-container">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`chatbot-msg-row ${msg.sender === 'user' ? 'msg-user' : 'msg-bot'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="chatbot-bot-avatar-small">
                    <i className="fas fa-robot"></i>
                  </div>
                )}
                <div className="chatbot-bubble">
                  <div className="chatbot-bubble-text">
                    {formatMessageText(msg.text)}
                  </div>

                  {/* Rich Contact Action Cards */}
                  {msg.isContact && (
                    <div className="chatbot-contact-cards">
                      <a 
                        href={`https://wa.me/${cleanPhone}?text=Hi%20Pranjal,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity!`}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="chatbot-action-card whatsapp-card"
                      >
                        <div className="action-icon-circle whatsapp-bg">
                          <i className="fab fa-whatsapp"></i>
                        </div>
                        <div className="action-info">
                          <span className="action-name">WhatsApp Chat</span>
                          <span className="action-value">+91 9270756299</span>
                        </div>
                        <i className="fas fa-arrow-right action-arrow"></i>
                      </a>

                      <a 
                        href={`mailto:${profile?.email}?subject=Opportunity%20via%20AI%20Portfolio`}
                        className="chatbot-action-card email-card"
                      >
                        <div className="action-icon-circle email-bg">
                          <i className="fas fa-envelope"></i>
                        </div>
                        <div className="action-info">
                          <span className="action-name">Direct Email</span>
                          <span className="action-value">{profile?.email}</span>
                        </div>
                        <i className="fas fa-arrow-right action-arrow"></i>
                      </a>

                      <a 
                        href={`tel:${profile?.phone}`}
                        className="chatbot-action-card phone-card"
                      >
                        <div className="action-icon-circle phone-bg">
                          <i className="fas fa-phone-alt"></i>
                        </div>
                        <div className="action-info">
                          <span className="action-name">Direct Call</span>
                          <span className="action-value">{profile?.phone}</span>
                        </div>
                        <i className="fas fa-arrow-right action-arrow"></i>
                      </a>

                      <a 
                        href={profile?.linkedinUrl}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="chatbot-action-card linkedin-card"
                      >
                        <div className="action-icon-circle linkedin-bg">
                          <i className="fab fa-linkedin-in"></i>
                        </div>
                        <div className="action-info">
                          <span className="action-name">LinkedIn Profile</span>
                          <span className="action-value">in/pranjal-chirmade</span>
                        </div>
                        <i className="fas fa-external-link-alt action-arrow"></i>
                      </a>

                      <a 
                        href={profile?.githubUrl}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="chatbot-action-card github-card"
                      >
                        <div className="action-icon-circle github-bg">
                          <i className="fab fa-github"></i>
                        </div>
                        <div className="action-info">
                          <span className="action-name">GitHub Repos</span>
                          <span className="action-value">pranjalchirmade09326-hash</span>
                        </div>
                        <i className="fas fa-external-link-alt action-arrow"></i>
                      </a>

                      <a 
                        href={profile?.resumePath || '/assets/resume-preview.jpg'}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="chatbot-action-card resume-card"
                      >
                        <div className="action-icon-circle resume-bg">
                          <i className="fas fa-file-pdf"></i>
                        </div>
                        <div className="action-info">
                          <span className="action-name">AI Developer Resume</span>
                          <span className="action-value">View Verified Resume PDF</span>
                        </div>
                        <i className="fas fa-arrow-right action-arrow"></i>
                      </a>

                      <button 
                        className="chatbot-form-button"
                        onClick={scrollToContactForm}
                        type="button"
                      >
                        <i className="fas fa-paper-plane"></i>
                        <span>Open Full Contact Form</span>
                      </button>
                    </div>
                  )}

                  <span className="chatbot-timestamp">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chatbot-msg-row msg-bot">
                <div className="chatbot-bot-avatar-small">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="chatbot-bubble typing-bubble">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="chatbot-quick-chips">
            {quickPrompts.map((p, idx) => (
              <button 
                key={idx} 
                className="quick-chip-btn"
                onClick={() => handleSendMessage(p.query)}
                type="button"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="chatbot-input-bar">
            <input 
              ref={inputRef}
              type="text" 
              className="chatbot-input"
              placeholder="Ask anything (e.g. AI skills, projects, contact)..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button 
              className="chatbot-send-btn" 
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim()}
              title="Send message"
              type="button"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button 
        className={`ai-chatbot-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Assistant"
        title={isOpen ? "Close Assistant" : "Ask Pranjal AI Assistant"}
        type="button"
      >
        <span className="chatbot-pulse-ring"></span>
        <span className="chatbot-trigger-icon">
          {isOpen ? (
            <i className="fas fa-times"></i>
          ) : (
            <i className="fas fa-robot"></i>
          )}
        </span>
        {!isOpen && (
          <span className="ai-chatbot-badge">
            <span className="pulse-dot-green"></span>
            <span>Ask Pranjal AI</span>
          </span>
        )}
      </button>
    </div>
  );
}
