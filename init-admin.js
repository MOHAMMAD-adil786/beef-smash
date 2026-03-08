import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyAz0U4_5aqiklf5rAgC1VHlTtSIGflMbYI",
    authDomain: "beef-smash-a09d1.firebaseapp.com",
    projectId: "beef-smash-a09d1",
    storageBucket: "beef-smash-a09d1.firebasestorage.app",
    messagingSenderId: "169769704977",
    appId: "1:169769704977:web:23f3af2f8b6ee0990f9bb0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const ADMIN_EMAIL = "superadmin@beefsmash.com";
const ADMIN_PASSWORD = "adminPASSWORD123!"; // Stronger password

async function initAdmin() {
    console.log("🚀 Initializing Admin Account...");
    
    let uid;

    try {
        // 1. Try to create the user
        console.log(`Step 1: Creating Auth user ${ADMIN_EMAIL}...`);
        const userCredential = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
        uid = userCredential.user.uid;
        console.log("✅ Auth user created successfully.");
    } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
            console.log("ℹ️ User already exists in Auth. Proceeding to login...");
            const userCredential = await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
            uid = userCredential.user.uid;
            console.log("✅ Logged in successfully.");
        } else {
            console.error("❌ Auth Error:", error.message);
            return;
        }
    }

    try {
        // 2. Set Admin role in Firestore
        console.log(`Step 2: Setting 'admin' role for UID: ${uid}...`);
        await setDoc(doc(db, "users", uid), {
            uid: uid,
            email: ADMIN_EMAIL,
            displayName: "Administrator",
            role: "admin",
            createdAt: new Date().toISOString()
        }, { merge: true });
        
        console.log("✅ Firestore role updated successfully.");
        console.log("\n✨ ADMIN SETUP COMPLETE!");
        console.log(`📧 Email: ${ADMIN_EMAIL}`);
        console.log(`🔑 Password: ${ADMIN_PASSWORD}`);
        console.log("\n👉 Now login at /admin using these credentials.");
    } catch (error) {
        console.error("❌ Firestore Error:", error.message);
    }
}

initAdmin();
