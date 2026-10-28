# Pranjal Chirmade - Full-Stack Portfolio (React + Node.js + MySQL)

A modern, high-impact personal portfolio built with **React.js**, **Node.js + Express**, and **MySQL**, styled with the editorial ocean aesthetic of [bodhipatil.com](https://www.bodhipatil.com/).

---

## ⚡ Quick Start (Fastest 1-Click Way)

In File Explorer, simply **Double-Click**:
* 👉 **`start-all.bat`** (Starts the backend server and automatically opens your portfolio in the browser at `http://localhost:5000`)

---

## 💻 Running via Command Prompt (CMD)

### Option 1: Full-Stack Mode (Backend API + Frontend UI together)
Open Command Prompt and run:
```cmd
cd /d D:\Portpolio\backend
npm start
```
Then open your browser at: **`http://localhost:5000`**

---

### Option 2: React Development Mode (Live Component Reloading)
Open a new Command Prompt window and run:
```cmd
cd /d D:\Portpolio\frontend
npm run dev
```
Then open your browser at: **`http://localhost:3000`**

---

### Option 3: Instant Browser View (Zero-Server Mode)
Double-click `D:\Portpolio\frontend\index.html` in File Explorer, or in CMD run:
```cmd
start D:\Portpolio\frontend\index.html
```

---

## 📁 Project Architecture

```
d:\Portpolio\
├── frontend\                         # React.js Client Application
│   ├── package.json                  # React 18, Vite dependencies
│   ├── vite.config.js                # Vite dev server configuration & API proxy
│   ├── index.html                    # HTML entrypoint with Anton/Oswald fonts
│   ├── public\assets\
│   │   └── resume-preview.jpg        # Verified resume snapshot
│   └── src\                          # Modular React Components
│       ├── main.jsx                  # React DOM root entrypoint
│       ├── App.jsx                   # Master component orchestration
│       ├── index.css                 # Exact Bodhi Patil ocean stylesheet
│       ├── data\
│       │   └── portfolioData.js      # Centralized profile, projects & skills
│       └── components\
│           ├── Navbar.jsx            # Responsive navigation & mobile menu
│           ├── FloatingDock.jsx      # Sticky left LinkedIn & GitHub favicons
│           ├── Hero.jsx              # High-impact title & "Dive Deeper" button
│           ├── Marquee.jsx           # Infinite "AS FEATURED ON" ticker
│           ├── MyStory.jsx           # Two-column narrative & profile card
│           ├── Experience.jsx        # KinGuard / Good Health 24/7 timeline
│           ├── Projects.jsx          # "Making Waves" projects with category filters
│           ├── ProjectModal.jsx      # Deep-dive architecture modal
│           ├── Skills.jsx            # "Topics & Toolbox" categorized grid
│           ├── Terminal.jsx          # Interactive developer CLI console emulator
│           ├── Education.jsx         # NMU B.E. 8.90 CGPA & CDAC PG Diploma
│           ├── Contact.jsx           # Contact cards & interactive form
│           └── Footer.jsx            # Copyright & Back-to-top button
│
├── backend\                          # Node.js + Express REST API
│   ├── package.json                  # express, cors, dotenv, mysql2
│   ├── server.js                     # Express API entrypoint
│   ├── schema.sql                    # MySQL database creation script
│   ├── .env                          # Database & port environment variables
│   ├── config\
│   │   └── db.js                     # MySQL connection pool with fallback
│   ├── data\
│   │   ├── projects.json             # Projects data
│   │   ├── profile.json              # Bio metadata
│   │   └── messages.json             # Message storage backup
│   └── routes\
│       ├── projects.js               # GET /api/projects
│       └── contact.js                # POST /api/contact & GET /api/contact/messages
│
├── start-all.bat                     # 1-Click full-stack launcher
├── run-frontend.bat                  # 1-Click React frontend launcher
└── run-backend.bat                   # 1-Click backend launcher
```

---

## 🌐 Live Profiles
- **LinkedIn**: [https://www.linkedin.com/in/pranjal-chirmade/](https://www.linkedin.com/in/pranjal-chirmade/)
- **GitHub**: [https://github.com/pranjalchirmade09326-hash](https://github.com/pranjalchirmade09326-hash)
