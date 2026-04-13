const express = require('express');
const router = express.Router();
const Memory = require('../models/Memory');
const memoryService = require('../services/memoryService');

// GET /api/memory/customer/:id
router.get('/customer/:id', async (req, res) => {
  try {
    const memories = await Memory.find({ customerId: req.params.id }).sort({ createdAt: -1 });
    res.json(memories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/memory/generate (Manual trigger if needed)
router.post('/generate', async (req, res) => {
  const { customerId, sessionId, transcript } = req.body;
  try {
    const memory = await memoryService.generateHindsight(customerId, sessionId, transcript);
    res.json(memory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
