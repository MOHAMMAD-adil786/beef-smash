# Beef Smash - Firebase Integration Guide

This guide provides example React code snippets and instructions for using Firebase Auth, Firestore, and Storage in the Beef Smash project.

## 1. Firebase Authentication

### Signup with Profile Sync
```javascript
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export const signUp = async (email, password, displayName, phone) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 1. Update Profile in Auth
    await updateProfile(user, { displayName });

    // 2. Sync Profile to Firestore
    await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName,
        email,
        phone,
        role: 'user',
        createdAt: new Date().toISOString()
    });
};
```

### Login
```javascript
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export const login = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
};
```

## 2. Firestore (Database)

### Real-time Menu Subscription
```javascript
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../firebase";

export const subscribeToMenu = (callback) => {
    const q = query(collection(db, "menu"), orderBy("name"));
    return onSnapshot(q, (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(items);
    });
};
```

### Real-time Cart Sync
```javascript
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase";

// Listen for updates
export const subscribeToCart = (userId, callback) => {
    return onSnapshot(doc(db, "carts", userId), (docSnap) => {
        callback(docSnap.data()?.items || []);
    });
};

// Update cart
export const syncCartToFirestore = async (userId, items) => {
    await setDoc(doc(db, "carts", userId), { items, updatedAt: new Date().toISOString() });
};
```

## 3. Firebase Storage (Images)

### Upload Menu Image
```javascript
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";

export const uploadMenuImage = async (file) => {
    const storageRef = ref(storage, `menu/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
};
```

## 4. Deployment Instructions

1. **Build the project**:
   ```bash
   npm run build
   ```
2. **Deploy to Firebase**:
   ```bash
   firebase deploy
   ```

## 5. Admin Setup

To grant a user admin privileges:
1. Go to the **Firebase Console**.
2. Navigate to **Firestore Database**.
3. Find the user's document in the `users` collection.
4. Set the `role` field to `admin`.
5. The user will now have access to the `/admin` dashboard.
