const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/warden');

// Temporal Ledger Schema
const temporalLedgerSchema = new mongoose.Schema({
  userId: String,
  minutes: [String], // Array of minute-level entries
  hours: [String],
  days: [String],
  weeks: [String],
  months: [String],
  years: [String],
  decades: [String],
  generations: [String],
});

const TemporalLedger = mongoose.model('TemporalLedger', temporalLedgerSchema);

// Middleware
app.use(express.json());

// Basic routes
app.get('/api/ledger', async (req, res) => {
  const ledgers = await TemporalLedger.find();
  res.json(ledgers);
});

// Socket.io for heartbeat
io.on('connection', (socket) => {
  console.log('Client connected');

  // Send heartbeat every second
  const heartbeat = setInterval(() => {
    socket.emit('heartbeat', { timestamp: new Date() });
  }, 1000);

  socket.on('disconnect', () => {
    console.log('Client disconnected');
    clearInterval(heartbeat);
  });

  // Handle task submission
  socket.on('submitTask', (data) => {
    // Logic to handle task submission
    console.log('Task submitted:', data);
    // Check if 16 tasks submitted to silence 05:00 alarm
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});