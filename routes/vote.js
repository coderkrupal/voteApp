const express = require('express');
const Candidate = require('../models/candidate');
const User = require('../models/users');

const router = express.Router();

/*
POST /vote
Body:
{
  "userId": "USER_ID",
  "party": "BJP"
}
*/

router.post('/', async (req, res) => {
  try {
    const { userId, party } = req.body;

    // 1️⃣ Check user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // 2️⃣ Check if already voted
    if (user.isVoted) {
      return res.status(400).json({ message: 'User has already voted' });
    }

    // 3️⃣ Find candidate by party
    const candidate = await Candidate.findOne({ party });
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    // 4️⃣ Register vote
    candidate.votes.push({ user: user._id });
    candidate.votescount += 1;
    await candidate.save();

    // 5️⃣ Mark user as voted
    user.isVoted = true;
    await user.save();

    res.json({
      message: `✅ Vote successfully given to ${party}`
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
    console.log("error")
  }
});

module.exports = router;
