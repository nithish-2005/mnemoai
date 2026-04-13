const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');
const Ticket = require('../models/Ticket');

router.get('/customers', async (req, res) => {
  try {
    const customers = await Customer.find().sort({ frustrationScore: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const [open, resolved, escalated] = await Promise.all([
      Ticket.countDocuments({ status: 'open' }),
      Ticket.countDocuments({ status: 'resolved' }),
      Ticket.countDocuments({ status: 'escalated' })
    ]);
    res.json({ tickets: { open, resolved, escalated } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
