const express = require('express');
const { evaluateEnglish } = require('../services/aiClient');

const router = express.Router();

// POST /api/english/feedback  { topic, explanation }
router.post('/feedback', async (req, res) => {
  try {
    const { topic, explanation } = req.body;
    if (!topic || !explanation || explanation.trim().length < 20) {
      return res.status(400).json({ error: 'Please provide a topic and an explanation of at least 20 characters.' });
    }
    const feedback = await evaluateEnglish({ topic, explanation });
    res.json(feedback);
  } catch (err) {
    console.error('English feedback error:', err);
    res.status(500).json({ error: err.message || 'AI evaluation failed.' });
  }
});

module.exports = router;
