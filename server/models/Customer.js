const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  customerId: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  plan: { type: String, enum: ['free', 'pro', 'enterprise'], default: 'free' },
  environment: {
    os: String,
    browser: String,
    device: String
  },
  frustrationScore: { type: Number, default: 0, min: 0, max: 10 },
  totalSessions: { type: Number, default: 0 },
  lastSession: Date,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Customer', CustomerSchema);
