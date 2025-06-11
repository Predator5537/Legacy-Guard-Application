const express = require('express');
const router = express.Router();
const Attorney = require('../models/Attorney'); // You'll create a simple model

router.get('/', async (req, res) => {
  try {
    const attorneys = await Attorney.find();
    res.json(attorneys);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch attorneys' });
  }
});

module.exports = router;
