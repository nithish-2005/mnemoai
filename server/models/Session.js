const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  customerId: String,
  status: { type: String, enum: ['active', 'ended'], default: 'active' },
  transcript: [{
    role: { type: String, enum: ['user', 'assistant'] },
    content: String,
    timestamp: Date
  }],
  startedAt: { type: Date, default: Date.now },
  endedAt: Date
});

module.exports = mongoose.model('Session', SessionSchema);
