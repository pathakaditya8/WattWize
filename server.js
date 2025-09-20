// server.js
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5500", // Your frontend URL
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
  console.log('A user connected');

  // This is where your hardware chip would send data
  // For now, we can simulate it
  setInterval(() => {
    const simulatedWatts = 500 + Math.random() * 1000;
    socket.emit('new-reading', { watts: simulatedWatts });
  }, 2000);

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// src/routes/data.js
const express = require('express');
const router = express.Router();
const dataController = require('../controllers/dataController');
const authMiddleware = require('../middleware/authMiddleware'); // Protects routes

// @route   GET /api/data/summary
// @desc    Get a summary of energy usage for the last 24 hours
router.get('/summary', authMiddleware, dataController.getEnergySummary);

// @route   GET /api/data/appliances
// @desc    Get a breakdown of usage by appliance
router.get('/appliances', authMiddleware, dataController.getApplianceBreakdown);

module.exports = router;