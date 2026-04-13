const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true },
  customerId: { type: String, required: true },
  sessionId: String,
  issue: String,
  status: { type: String, enum: ['open', 'resolved', 'escalated'], default: 'open' },
  resolution: String,
  whatWorked: [String],
  whatFailed: [String],
  agentNotes: String,
  createdAt: { type: Date, default: Date.now },
  resolvedAt: Date
});

module.exports = mongoose.model('Ticket', TicketSchema);
