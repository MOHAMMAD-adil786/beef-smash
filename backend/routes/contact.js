const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const auth = require('../middleware/auth');

// POST new contact message
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        const newMessage = {
            name,
            email,
            phone,
            message,
            status: 'unread',
            createdAt: new Date().toISOString()
        };
        const docRef = await db.collection('messages').add(newMessage);

        // Placeholder for email notification
        console.log(`New message from ${name}. Email notification would be sent to restaurant owner.`);

        res.status(201).json({ id: docRef.id, message: 'Message sent successfully' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET all messages (Admin Protected)
router.get('/', auth, async (req, res) => {
    try {
        const snapshot = await db.collection('messages').orderBy('createdAt', 'desc').get();
        const messages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE message status (Admin Protected)
router.put('/:id', auth, async (req, res) => {
    try {
        await db.collection('messages').doc(req.params.id).update({ status: req.body.status });
        res.json({ id: req.params.id, status: req.body.status });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
