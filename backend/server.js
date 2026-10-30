const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files if accessed directly (prefer compiled production dist if available)
const frontendDistPath = path.join(__dirname, '../frontend/dist');
const frontendPath = fs.existsSync(frontendDistPath) ? frontendDistPath : path.join(__dirname, '../frontend');
app.use(express.static(frontendPath));

// API Routes
const projectsRoutes = require('./routes/projects');
const contactRoutes = require('./routes/contact');
const profileData = require('./data/profile.json');

app.use('/api/projects', projectsRoutes);
app.use('/api/contact', contactRoutes);

// Profile API endpoint
app.get('/api/profile', (req, res) => {
  res.json({ success: true, data: profileData });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Pranjal Chirmade Portfolio API'
  });
});

// Fallback to frontend index.html for any unmapped route
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 Portfolio Backend running on port ${PORT}`);
  console.log(`🌐 Local API: http://localhost:${PORT}/api/health`);
  console.log(`📁 Serving Frontend from: ${frontendPath}`);
  console.log(`===============================================`);
});
