const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/users');

const router = express.Router();

/* ===================== SIGNUP ===================== */
router.post('/signup', async (req, res) => {
    try {
        console.log("BODY 👉", req.body);

        const name = req.body.name;
        const age = req.body.age;
        const email = req.body.email;
        const mobile = req.body.mobile;
        const adress = req.body.adress;
        const adharNumber = req.body.adharNumber;
        const plainPassword = req.body.password;
        const role = req.body.role;

        if (!plainPassword) {
            return res.status(400).json({ message: "Password is required" });
        }

        const hashedPassword = await bcrypt.hash(plainPassword, 10);

        const user = await User.create({
            name,
            age,
            email,
            mobile,
            adress,
            adharNumber,
            password: hashedPassword,
            role
        });

        res.status(201).json({
            message: "User registered successfully",
            userId: user._id
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});



/* ===================== LOGIN ===================== */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Generate token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET || 'voting_secret_key',
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
