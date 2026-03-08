import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

// Auth state observer
export const subscribeToAuthChanges = (callback) => {
    return onAuthStateChanged(auth, callback);
};

// Signup
export const signUp = async (email, password, displayName, phone) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update profile
        await updateProfile(user, { displayName });

        // Sync with Firestore
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            displayName,
            email,
            phone,
            role: 'user', // Default role
            createdAt: new Date().toISOString()
        });

        return { user, error: null };
    } catch (error) {
        return { user: null, error: error.message };
    }
};

// Login
export const login = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { user: userCredential.user, error: null };
    } catch (error) {
        return { user: null, error: error.message };
    }
};

// Logout
export const logout = async () => {
    try {
        await signOut(auth);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

// Get User Profile from Firestore
export const getUserProfile = async (uid) => {
    try {
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { profile: docSnap.data(), error: null };
        } else {
            return { profile: null, error: "Profile not found" };
        }
    } catch (error) {
        return { profile: null, error: error.message };
    }
};
