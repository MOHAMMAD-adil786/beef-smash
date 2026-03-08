import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// Your Firebase Config (copied from src/firebase.js)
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

const ADMIN_UID = "Ia4AhLioiTX0QeN9QgaoY7fa2Kt1";
const ADMIN_EMAIL = "admin@beefsmash.com";

async function makeAdmin() {
    try {
        console.log(`🚀 Setting role 'admin' for UID: ${ADMIN_UID}...`);

        await setDoc(doc(db, "users", ADMIN_UID), {
            uid: ADMIN_UID,
            email: ADMIN_EMAIL,
            displayName: "Admin",
            role: "admin",
            updatedAt: new Date().toISOString()
        }, { merge: true });

        console.log("✅ Success! Your account is now a verified Admin.");
        console.log("👉 Now log in to your website at /admin");
        process.exit(0);
    } catch (error) {
        console.error("❌ Error setting admin role:", error.message);
        process.exit(1);
    }
}

makeAdmin();
