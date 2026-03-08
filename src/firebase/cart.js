import {
    doc,
    setDoc,
    onSnapshot,
    deleteDoc,
    getDoc,
    updateDoc
} from "firebase/firestore";
import { db } from "../firebase";

const CART_COLLECTION = "carts";

// Subscribe to cart updates for a specific user
export const subscribeToCart = (userId, callback) => {
    if (!userId) return () => { };

    const docRef = doc(db, CART_COLLECTION, userId);
    return onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
            callback(docSnap.data().items || []);
        } else {
            callback([]);
        }
    });
};

// Add item to cart in Firestore
export const addToCartFirestore = async (userId, item) => {
    if (!userId) return;
    try {
        const docRef = doc(db, CART_COLLECTION, userId);
        const docSnap = await getDoc(docRef);
        let items = [];

        if (docSnap.exists()) {
            items = docSnap.data().items || [];
        }

        // Create a unique key based on item ID and selected toppings
        const toppingsKey = item.selectedToppings
            ? item.selectedToppings.map(t => t.id).sort().join('-')
            : '';
        const cartId = `${item.id}-${toppingsKey}`;

        const existingIndex = items.findIndex(i => (i.cartId || i.id) === cartId);

        if (existingIndex > -1) {
            items[existingIndex].quantity = (items[existingIndex].quantity || 1) + (item.quantity || 1);
        } else {
            items.push({ ...item, cartId, quantity: item.quantity || 1 });
        }

        await setDoc(docRef, {
            items,
            updatedAt: new Date().toISOString()
        }, { merge: true });
    } catch (error) {
        console.error("Error adding to cart:", error);
    }
};

// Remove item from cart in Firestore
export const removeFromCartFirestore = async (userId, cartId) => {
    if (!userId) return;
    try {
        const docRef = doc(db, CART_COLLECTION, userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const items = docSnap.data().items || [];
            const filteredItems = items.filter(item => (item.cartId || item.id) !== cartId);

            await updateDoc(docRef, {
                items: filteredItems,
                updatedAt: new Date().toISOString()
            });
        }
    } catch (error) {
        console.error("Error removing from cart:", error);
    }
};

// Update quantity in Firestore
export const updateCartItemQuantityFirestore = async (userId, cartId, delta) => {
    if (!userId) return;
    try {
        const docRef = doc(db, CART_COLLECTION, userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const items = docSnap.data().items || [];
            const updatedItems = items.map(item => {
                if ((item.cartId || item.id) === cartId) {
                    const newQty = Math.max(1, (item.quantity || 1) + delta);
                    return { ...item, quantity: newQty };
                }
                return item;
            });

            await updateDoc(docRef, {
                items: updatedItems,
                updatedAt: new Date().toISOString()
            });
        }
    } catch (error) {
        console.error("Error updating quantity:", error);
    }
};

// Clear cart from Firestore
export const clearCartFirestore = async (userId) => {
    if (!userId) return;
    try {
        const docRef = doc(db, CART_COLLECTION, userId);
        await deleteDoc(docRef);
    } catch (error) {
        console.error("Error clearing cart:", error);
    }
};
