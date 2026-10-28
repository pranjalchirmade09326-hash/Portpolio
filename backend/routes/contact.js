const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { pool, isDbConnected } = require('../config/db');

const messagesFilePath = path.join(__dirname, '../data/messages.json');

// Initialize messages file if not exists
if (!fs.existsSync(messagesFilePath)) {
  fs.writeFileSync(messagesFilePath, JSON.stringify([], null, 2));
}

// POST /api/contact - handle incoming contact messages
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, and message.'
    });
  }

  const safeSubject = subject || 'Portfolio Inquiry';
  let savedInMysql = false;

  // 1. Try saving into MySQL
  if (pool && isDbConnected()) {
    try {
      const sql = 'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)';
      const [result] = await pool.execute(sql, [name, email, safeSubject, message]);
      savedInMysql = true;
      console.log(`✅ [MySQL Insert] Message from ${name} saved into MySQL (ID: ${result.insertId})`);
    } catch (dbErr) {
      console.error('⚠️ [MySQL Error] Could not insert to MySQL, saving to backup file:', dbErr.message);
    }
  }

  // 2. Always keep backup in JSON
  const newMessage = {
    id: Date.now().toString(),
    name,
    email,
    subject: safeSubject,
    message,
    savedInMysql,
    receivedAt: new Date().toISOString()
  };

  try {
    const raw = fs.readFileSync(messagesFilePath, 'utf8');
    const messages = JSON.parse(raw || '[]');
    messages.push(newMessage);
    fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2));

    console.log(`📩 [Contact Form] Delivered from ${name} (${email})`);

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received.',
      savedInMysql,
      data: {
        id: newMessage.id,
        name: newMessage.name,
        receivedAt: newMessage.receivedAt
      }
    });
  } catch (err) {
    console.error('Error saving message to backup:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error while saving message.'
    });
  }
});

// GET /api/contact/messages - view received inquiries
router.get('/messages', async (req, res) => {
  if (pool && isDbConnected()) {
    try {
      const [rows] = await pool.query('SELECT * FROM messages ORDER BY id DESC');
      return res.json({ success: true, source: 'mysql', count: rows.length, data: rows });
    } catch (e) {
      console.log('Falling back to file...');
    }
  }

  try {
    const raw = fs.readFileSync(messagesFilePath, 'utf8');
    const messages = JSON.parse(raw || '[]');
    res.json({ success: true, source: 'file', count: messages.length, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not read messages.' });
  }
});

module.exports = router;
