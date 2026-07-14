const express = require('express');
const router = express.Router();
const db = require('../db');

// Fetch all messages (history)
router.get('/', (req, res) => {
  db.all('SELECT * FROM messages ORDER BY timestamp ASC', [], (err, rows) => {
    if (err) {
      console.error('Error fetching messages', err.message);
      return res.status(500).json({ error: 'Internal server error' });
    }
    res.json(rows);
  });
});

// Send a new message via REST API
router.post('/', (req, res) => {
  const { username, text } = req.body;
  
  if (!username || !text) {
    return res.status(400).json({ error: 'Username and text are required' });
  }

  const sql = 'INSERT INTO messages (username, text) VALUES (?, ?)';
  db.run(sql, [username, text], function(err) {
    if (err) {
      console.error('Error inserting message', err.message);
      return res.status(500).json({ error: 'Internal server error' });
    }
    
    // We can also fetch the newly inserted message to return its timestamp
    const newMessageId = this.lastID;
    db.get('SELECT * FROM messages WHERE id = ?', [newMessageId], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Error retrieving saved message' });
      }
      
      // Ideally, the server should broadcast this message via socket.io, 
      // but since we are handling this in a separate route file, we can pass the io instance 
      // or handle the broadcast in server.js when the socket event is fired directly.
      // We'll primarily rely on socket.io for real-time sending, but keep this REST endpoint for completeness.
      
      res.status(201).json(row);
    });
  });
});

module.exports = router;
