const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const profileData = require('../backend/data/profile.json');
const projectsData = require('../backend/data/projects.json');

// Profile endpoint
app.get('/api/profile', (req, res) => {
  res.json({ success: true, data: profileData });
});

// Projects endpoint with category filtering
app.get('/api/projects', (req, res) => {
  const category = req.query.category;
  if (category && category !== 'all') {
    const filtered = projectsData.filter(
      (p) => p.category && p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json({ success: true, data: filtered });
  }
  res.json({ success: true, data: projectsData });
});

// Contact endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'Please provide name, email, and message.' 
    });
  }
  res.status(201).json({
    success: true,
    message: 'Thank you for reaching out, Pranjal will get back to you shortly!',
    data: { name, email, subject, timestamp: new Date().toISOString() }
  });
});

// System Health diagnostic endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Pranjal Chirmade Full-Stack Portfolio API',
    runtime: 'Vercel Serverless Function'
  });
});

module.exports = app;
