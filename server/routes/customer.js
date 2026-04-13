const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');
const Memory = require('../models/Memory');
const Ticket = require('../models/Ticket');
const { v4: uuidv4 } = require('uuid');

// NEW: Get all customers for admin/sidebar
router.get('/all', async (req, res) => {
  try {
    const customers = await Customer.find({}).sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// NODE B + C + D: Identify
router.post('/identify', async (req, res) => {
  const { email } = req.body;
  try {
    let customer = await Customer.findOne({ email });
    let isReturning = true;

    if (!customer) {
      isReturning = false;
      customer = await Customer.create({
        customerId: uuidv4(),
        name: email.split('@')[0],
        email,
        plan: 'free',
        environment: req.body.environment || { os: 'Unknown', browser: 'Unknown' },
        frustrationScore: 0,
        totalSessions: 0,
        createdAt: new Date()
      });
    }

    res.json({ customer, isReturning });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// NODE E: Context
router.get('/:id/context', async (req, res) => {
  try {
    const customerId = req.params.id;
    const [customer, memories, openTickets, resolvedTickets] = await Promise.all([
      Customer.findOne({ customerId }),
      Memory.find({ customerId }).sort({ createdAt: -1 }).limit(5),
      Ticket.find({ customerId, status: 'open' }),
      Ticket.find({ customerId, status: 'resolved' }).limit(10)
    ]);
    
    res.json({ customer, memories, openTickets, resolvedTickets });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id/memories', async (req, res) => {
  try {
    const memories = await Memory.find({ customerId: req.params.id }).sort({ createdAt: -1 });
    res.json(memories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id/tickets', async (req, res) => {
  try {
    const tickets = await Ticket.find({ customerId: req.params.id }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
