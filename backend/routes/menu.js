const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const auth = require('../middleware/auth');

// GET all menu items
router.get('/', async (req, res) => {
    try {
        const snapshot = await db.collection('menu').get();
        const menu = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(menu);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new menu item (Admin Protected)
router.post('/', auth, async (req, res) => {
    try {
        const newItem = req.body;
        const docRef = await db.collection('menu').add(newItem);
        res.status(201).json({ id: docRef.id, ...newItem });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE menu item (Admin Protected)
router.put('/:id', auth, async (req, res) => {
    try {
        await db.collection('menu').doc(req.params.id).update(req.body);
        res.json({ id: req.params.id, ...req.body });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE menu item (Admin Protected)
router.delete('/:id', auth, async (req, res) => {
    try {
        await db.collection('menu').doc(req.params.id).delete();
        res.json({ message: 'Item deleted' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
