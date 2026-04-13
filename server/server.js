require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const compression = require('compression');
const bodyParser = require('body-parser');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all during development to fix 400 Bad Request
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(compression());
app.use(bodyParser.json());

// DB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/Mnemo')
  .then(() => console.log('✅ Mnemo Database Connected'))
  .catch(err => console.error('❌ DB Connection Error:', err));

// Routes
const customerRoutes = require('./routes/customer');
const ticketRoutes = require('./routes/ticket');
const memoryRoutes = require('./routes/memory');
const adminRoutes = require('./routes/admin');

app.use('/api/customer', customerRoutes);
app.use('/api/ticket', ticketRoutes);
app.use('/api/memory', memoryRoutes);
app.use('/api/admin', adminRoutes);

// Socket.io Handler
require('./services/socketHandler')(io);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', project: 'Mnemo', version: '1.0.0' });
});

// Start Server
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Mnemo Server running on port ${PORT}`);
});

module.exports = { app, io };
