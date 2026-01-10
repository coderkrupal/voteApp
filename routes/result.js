const express = require('express');
const Candidate = require('../models/candidate');

const router = express.Router();

/*
GET /results
*/
router.get('/', async (req, res) => {
  try {
    const results = await Candidate.find(
      {},
      { name: 1, party: 1, votescount: 1, _id: 0 }
    );

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
