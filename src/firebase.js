import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
    initializeFirestore,
    persistentLocalCache,
    persistentMultipleTabManager
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAz0U4_5aqiklf5rAgC1VHlTtSIGflMbYI",
    authDomain: "beef-smash-a09d1.firebaseapp.com",
    projectId: "beef-smash-a09d1",
    storageBucket: "beef-smash-a09d1.firebasestorage.app",
    messagingSenderId: "169769704977",
    appId: "1:169769704977:web:23f3af2f8b6ee0990f9bb0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);

// Initialize Firestore with Multi-Tab Persistence (Modern API)
export const db = initializeFirestore(app, {
    localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager()
    })
});

export const storage = getStorage(app);

export default app;
