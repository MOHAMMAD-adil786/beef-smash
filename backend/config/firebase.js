const admin = require('firebase-admin');
const dotenv = require('dotenv');

dotenv.config();

// In a real production environment, you would use a service account JSON file.
// For this implementation, we expect the service account details in environment variables or a local file.
let serviceAccount;

try {
    // Try to load from a local file if it exists
    serviceAccount = require('../serviceAccountKey.json');
} catch (e) {
    // Fallback to environment variables if the file is missing
    console.log('serviceAccountKey.json not found, attempting to use environment variables.');
    serviceAccount = {
        project_id: process.env.FIREBASE_PROJECT_ID,
        private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        client_email: process.env.FIREBASE_CLIENT_EMAIL,
    };
}

// In-memory mock data
let mockMenu = [
    { id: '1', name: 'Classic Smash', category: 'Smash Burgers', price: '$8.99', description: 'The original. Juicy smashed beef, melted cheese, soft bun, bold sauce.', image: '/classic_smash_burger_1769985467683.png', inStock: true, badge: 'Best Seller' },
    { id: '2', name: 'Double Smash', category: 'Smash Burgers', price: '$11.99', description: 'Double meat, double cheese, double the flavor.', image: '/double_smash_burger_1769985483236.png', inStock: true },
    { id: '3', name: 'Oklahoma Onion', category: 'Smash Burgers', price: '$9.99', description: 'Beef smashed with paper-thin white onions for a sweet, charred flavor.', image: '/loaded_burger_1769985500210.png', inStock: true },
    { id: '4', name: 'Beef Shack', category: 'Premium Burgers', price: '$10.99', description: 'Fresh lettuce, tomatoes, pickles, and our signature shack sauce.', image: '/hero_burger_1769985453618.png', inStock: true, badge: 'Popular' },
    { id: '5', name: 'Truffle Swiss', category: 'Premium Burgers', price: '$13.99', description: 'Sautéed mushrooms, Swiss cheese, and luxurious truffle aioli.', image: '/mushroom_swiss_burger_1769990842886.png', inStock: true },
    { id: '6', name: 'Signature Fries', category: 'Fries & Sides', price: '$3.99', description: 'Thin-cut, sea salted, and perfectly crispy.', image: '/crispy_fries_1769985517280.png', inStock: true },
    { id: '7', name: 'Loaded Smash Fries', category: 'Fries & Sides', price: '$6.99', description: 'Fries topped with chopped burger meat, cheese, and smash sauce.', image: '/loaded_fries.png', inStock: true, badge: 'New' },
    { id: '8', name: 'Craft Milkshake', category: 'Drinks', price: '$5.99', description: 'Hand-spun vanilla bean or chocolate fudge.', image: '/milkshake.png', inStock: true },
    { id: '9', name: 'Mexican Coke', category: 'Drinks', price: '$3.50', description: 'Classic glass bottle with real cane sugar.', image: '/mexican_coke.png', inStock: true }
];

let mockMessages = [
    { id: 'm1', name: 'John Doe', email: 'john@example.com', phone: '123456789', message: 'I love your burgers!', status: 'unread', createdAt: new Date().toISOString() }
];

let mockConfig = {
    whatsapp: process.env.WHATSAPP_NUMBER || '923000000000',
    restaurantName: process.env.RESTAURANT_NAME || 'Beef Smash',
    address: '123 Burger Lane, Food City',
    hours: 'Mon-Sun: 12 PM - 12 AM',
    email: process.env.CONTACT_EMAIL || 'info@beefsmash.com'
};

try {
    if (serviceAccount && serviceAccount.project_id && serviceAccount.private_key && serviceAccount.private_key !== 'YourKeyHere') {
        adminApp = admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        db = admin.firestore();
        auth = admin.auth();
        console.log('Firebase initialized successfully.');
    } else {
        throw new Error('Placeholder credentials detected.');
    }
} catch (e) {
    console.error('Firebase initialization failed:', e.message);
    console.log('Running in MOCK MODE with local data.');

    db = {
        collection: (name) => ({
            get: async () => {
                console.log(`Mock DB: Accessing collection "${name}"`);
                if (name === 'menu') return { docs: mockMenu.map(item => ({ id: item.id, data: () => item })) };
                if (name === 'messages') return { docs: mockMessages.map(msg => ({ id: msg.id, data: () => msg })) };
                return { docs: [] };
            },
            doc: (id) => ({
                get: async () => {
                    if (name === 'config' && id === 'business') return { exists: true, data: () => mockConfig };
                    if (name === 'menu') {
                        const item = mockMenu.find(i => i.id === id);
                        return { exists: !!item, data: () => item };
                    }
                    return { exists: false, data: () => ({}) };
                },
                set: async (data) => {
                    if (name === 'config' && id === 'business') mockConfig = { ...mockConfig, ...data };
                    return {};
                },
                update: async (data) => {
                    if (name === 'menu') {
                        const idx = mockMenu.findIndex(i => i.id === id);
                        if (idx !== -1) mockMenu[idx] = { ...mockMenu[idx], ...data };
                    }
                    if (name === 'messages') {
                        const idx = mockMessages.findIndex(m => m.id === id);
                        if (idx !== -1) mockMessages[idx] = { ...mockMessages[idx], ...data };
                    }
                    return {};
                },
                delete: async () => {
                    if (name === 'menu') mockMenu = mockMenu.filter(i => i.id !== id);
                    return {};
                }
            }),
            add: async (data) => {
                const newId = Math.random().toString(36).substr(2, 9);
                if (name === 'menu') mockMenu.push({ id: newId, ...data });
                if (name === 'messages') mockMessages.push({ id: newId, ...data });
                return { id: newId };
            },
            where: function () { return this; },
            orderBy: function () { return this; }
        })
    };

    // Mock Auth
    auth = {
        verifyIdToken: async () => ({ uid: 'mock-admin' })
    };
}

module.exports = { admin, db, auth };
