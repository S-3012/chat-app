const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const db = require('./db');
const messagesRouter = require('./routes/messages');

const app = express();
const server = http.createServer(app);

// Enable CORS for frontend requests
app.use(cors());
app.use(express.json());

// Set up Socket.io with CORS
const io = new Server(server, {
  cors: {
    origin: '*', // For development, allow all origins
    methods: ['GET', 'POST']
  }
});

// REST API routes
app.use('/api/messages', messagesRouter);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Handle incoming messages
  socket.on('send_message', (data) => {
    const { username, text } = data;
    
    // Save to database
    const sql = 'INSERT INTO messages (username, text) VALUES (?, ?)';
    db.run(sql, [username, text], function(err) {
      if (err) {
        console.error('Socket error inserting message', err.message);
        return;
      }
      
      const newMessageId = this.lastID;
      db.get('SELECT * FROM messages WHERE id = ?', [newMessageId], (err, row) => {
        if (!err && row) {
          // Broadcast the newly saved message (with timestamp) to all connected clients
          io.emit('receive_message', row);
        }
      });
    });
  });

  // Handle typing indicator (Bonus)
  socket.on('typing', (username) => {
    socket.broadcast.emit('typing', username);
  });
  
  socket.on('stop_typing', () => {
    socket.broadcast.emit('stop_typing');
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
