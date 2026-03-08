import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase";

const MENU_COLLECTION = "menu";

// Subscribe to real-time menu updates
export const subscribeToMenu = (callback) => {
    const q = query(collection(db, MENU_COLLECTION), orderBy("category"), orderBy("name"));
    return onSnapshot(q, (snapshot) => {
        const items = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        callback(items);
    }, (error) => {
        console.error("Firestore Menu Subscription Error:", error);
    });
};

// Add new menu item
export const addMenuItem = async (item, imageFile) => {
    try {
        let imageUrl = item.image;

        if (imageFile) {
            const storageRef = ref(storage, `menu/${Date.now()}_${imageFile.name}`);
            const snapshot = await uploadBytes(storageRef, imageFile);
            imageUrl = await getDownloadURL(snapshot.ref);
        }

        const docRef = await addDoc(collection(db, MENU_COLLECTION), {
            ...item,
            image: imageUrl,
            createdAt: new Date().toISOString()
        });

        return { id: docRef.id, error: null };
    } catch (error) {
        return { id: null, error: error.message };
    }
};

// Update menu item
export const updateMenuItem = async (id, updates, imageFile) => {
    try {
        let imageUrl = updates.image;

        if (imageFile) {
            const storageRef = ref(storage, `menu/${Date.now()}_${imageFile.name}`);
            const snapshot = await uploadBytes(storageRef, imageFile);
            imageUrl = await getDownloadURL(snapshot.ref);
        }

        const docRef = doc(db, MENU_COLLECTION, id);
        await updateDoc(docRef, {
            ...updates,
            image: imageUrl,
            updatedAt: new Date().toISOString()
        });

        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

// Delete menu item
export const deleteMenuItem = async (id) => {
    try {
        const docRef = doc(db, MENU_COLLECTION, id);
        await deleteDoc(docRef);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};
