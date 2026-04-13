const mongoose = require('mongoose');

const auditSchema = new mongoose.Schema({
  actor: {
    type: String,
    default: 'MNEMO_AI',
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: ['CREATE_TICKET', 'RESOLVE_TICKET', 'ESCALATE_TICKET', 'FRUSTRATION_UPDATE']
  },
  customerId: {
    type: String,
    required: true,
    index: true
  },
  sessionId: String,
  targetId: String, // e.g. Ticket ID
  reasoning: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Audit', auditSchema);
