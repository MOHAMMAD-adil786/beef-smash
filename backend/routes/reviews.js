const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const auth = require('../middleware/auth');

// GET approved reviews
router.get('/', async (req, res) => {
    try {
        const snapshot = await db.collection('reviews').where('approved', '==', true).get();
        const reviews = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET all reviews (Admin Protected)
router.get('/all', auth, async (req, res) => {
    try {
        const snapshot = await db.collection('reviews').get();
        const reviews = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new review
router.post('/', async (req, res) => {
    try {
        const newReview = { ...req.body, approved: false, createdAt: new Date().toISOString() };
        const docRef = await db.collection('reviews').add(newReview);
        res.status(201).json({ id: docRef.id, ...newReview });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE review approval/status (Admin Protected)
router.put('/:id', auth, async (req, res) => {
    try {
        await db.collection('reviews').doc(req.params.id).update(req.body);
        res.json({ id: req.params.id, ...req.body });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
