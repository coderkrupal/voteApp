const express = require('express');
const Candidate = require('../models/candidate');
const auth = require('../middleware/auth');
const allowRoles = require('../middleware/role');


const router = express.Router();



const ADMIN_PASSWORD = "admin123"; // same password

/* ================= CREATE CANDIDATE (ADMIN ONLY) ================= */
router.post(
  '/create',
  auth,
  allowRoles('admin'),
  async (req, res) => {
    try {
      const { name, party, age } = req.body;

      const candidate = await Candidate.create({
        name,
        party,
        age
      });

      res.status(201).json({
        message: 'Candidate created successfully',
        candidate
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

/* ================= GET ALL CANDIDATES (LOGGED-IN USERS) ================= */
router.get(
  '/',
  auth,
  async (req, res) => {
    try {
      const candidates = await Candidate.find()
        .select('-votes') // hide voter list
        .sort({ votescount: -1 });

      res.status(200).json(candidates);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

/* ================= GET SINGLE CANDIDATE (ADMIN ONLY) ================= */
router.get(
  '/:id',
  auth,
  allowRoles('admin'),
  async (req, res) => {
    try {
      const candidate = await Candidate.findById(req.params.id)
        .populate('votes.user', 'name email');

      if (!candidate) {
        return res.status(404).json({ message: 'Candidate not found' });
      }

      res.status(200).json(candidate);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

module.exports = router;
