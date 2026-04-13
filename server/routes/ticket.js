const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const { v4: uuidv4 } = require('uuid');

router.post('/create', async (req, res) => {
  try {
    const ticket = await Ticket.create({
      ticketId: `TICK-${uuidv4().slice(0, 8)}`,
      customerId: req.body.customerId,
      sessionId: req.body.sessionId,
      issue: req.body.issue,
      status: 'open',
      createdAt: new Date()
    });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:id/update', async (req, res) => {
  try {
    const ticket = await Ticket.findOneAndUpdate(
      { ticketId: req.params.id },
      { $set: req.body },
      { new: true }
    );
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
