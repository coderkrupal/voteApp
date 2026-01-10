const express = require('express');
const Candidate = require('../models/candidate');

const router = express.Router();

router.post('/add-candidate', async (req, res) => {
  try {
    const { password, name, party, age } = req.body;

    if (password !== ADMIN_PASSWORD) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const candidate = await Candidate.create({
      name,
      party,
      age
    });

    res.status(201).json({
      message: 'Candidate added successfully',
      candidate
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
