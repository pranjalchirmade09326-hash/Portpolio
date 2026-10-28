const express = require('express');
const router = express.Router();
const projects = require('../data/projects.json');

// GET /api/projects - list all projects (optional ?category=filter)
router.get('/', (req, res) => {
  const { category } = req.query;
  if (category && category !== 'all') {
    const filtered = projects.filter(p => p.category === category);
    return res.json({ success: true, count: filtered.length, data: filtered });
  }
  res.json({ success: true, count: projects.length, data: projects });
});

// GET /api/projects/:id - get single project by ID
router.get('/:id', (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }
  res.json({ success: true, data: project });
});

module.exports = router;
