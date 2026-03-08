const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Simple admin login using a password set in environment variables
router.post('/login', (req, res) => {
    const { password } = req.body;
    console.log('Login attempt with password:', password);
    console.log('Expected password:', process.env.ADMIN_PASSWORD);

    if (password === process.env.ADMIN_PASSWORD) {
        console.log('Login successful');
        const token = jwt.sign({ admin: true }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ token });
    } else {
        console.log('Login failed: Invalid password');
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Validate token
router.get('/validate', (req, res) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ valid: false });

    try {
        jwt.verify(token, process.env.JWT_SECRET);
        res.json({ valid: true });
    } catch (e) {
        res.status(401).json({ valid: false });
    }
});

module.exports = router;
