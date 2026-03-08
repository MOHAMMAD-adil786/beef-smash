const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const auth = require('../middleware/auth');

// GET business config
router.get('/', async (req, res) => {
    try {
        const doc = await db.collection('config').doc('business').get();
        if (!doc.exists) {
            // Default config if not set
            return res.json({
                whatsapp: process.env.WHATSAPP_NUMBER || '923000000000',
                restaurantName: process.env.RESTAURANT_NAME || 'Beef Smash',
                address: '123 Burger Lane, Food City',
                hours: 'Mon-Sun: 12 PM - 12 AM',
                email: process.env.CONTACT_EMAIL || 'info@beefsmash.com'
            });
        }
        res.json(doc.data());
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE business config (Admin Protected)
router.put('/', auth, async (req, res) => {
    try {
        await db.collection('config').doc('business').set(req.body, { merge: true });
        res.json(req.body);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
