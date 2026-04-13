const mongoose = require('mongoose');

const MemorySchema = new mongoose.Schema({
  customerId: { type: String, required: true },
  sessionId: { type: String, required: true },
  summary: String,
  keyFacts: [String],
  unresolvedIssues: [String],
  resolvedIssues: [String],
  customerMood: { type: String, enum: ['frustrated', 'neutral', 'happy'] },
  importantContext: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Memory', MemorySchema);
