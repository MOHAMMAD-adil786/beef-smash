import { initializeApp } from 'firebase/app';
import { getFirestore, doc, updateDoc } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyAz0U4_5aqiklf5rAgC1VHlTtSIGflMbYI",
    authDomain: "beef-smash-a09d1.firebaseapp.com",
    projectId: "beef-smash-a09d1",
    storageBucket: "beef-smash-a09d1.firebasestorage.app",
    messagingSenderId: "169769704977",
    appId: "1:169769704977:web:23f3af2f8b6ee0990f9bb0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const updates = [
    { id: "pZuXc4YlXnOcNu84DDOb", name: "Classic Smash", image: "/classic_smash_burger_1769985467683.png" },
    { id: "WVC6QSzTctYm8RqI5X4X", name: "Signature Fries", image: "/crispy_fries_1769985517280.png" },
    { id: "Q0hBQALdh6sQqoANb1BH", name: "Beef Shack", image: "/loaded_burger_1769985500210.png" },
    { id: "dri2waLHlT43sBZpPy89", name: "Double Smash", image: "/double_smash_burger_1769985483236.png" }
];

async function updateMenu() {
    console.log("🚀 Updating menu images...");
    for (const update of updates) {
        try {
            const docRef = doc(db, "menu", update.id);
            await updateDoc(docRef, { image: update.image });
            console.log(`✅ Updated ${update.name}`);
        } catch (error) {
            console.error(`❌ Failed to update ${update.name}:`, error.message);
        }
    }
    console.log("✨ All updates complete!");
    process.exit(0);
}

updateMenu();
