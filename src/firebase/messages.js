import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    doc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";
import { db } from "../firebase";

const MESSAGES_COLLECTION = "messages";

// Send a message
export const sendMessage = async (messageData) => {
    try {
        const docRef = await addDoc(collection(db, MESSAGES_COLLECTION), {
            ...messageData,
            status: 'unread',
            createdAt: new Date().toISOString()
        });
        return { id: docRef.id, error: null };
    } catch (error) {
        return { id: null, error: error.message };
    }
};

// Subscribe to all messages (Admin)
export const subscribeToMessages = (callback) => {
    const q = query(collection(db, MESSAGES_COLLECTION), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
        callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
        console.error("Firestore Messages Subscription Error:", error);
    });
};

// Mark message as read
export const markMessageAsRead = async (messageId) => {
    try {
        const docRef = doc(db, MESSAGES_COLLECTION, messageId);
        await updateDoc(docRef, { status: 'read' });
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

// Delete a message
export const deleteMessage = async (messageId) => {
    try {
        const docRef = doc(db, MESSAGES_COLLECTION, messageId);
        await deleteDoc(docRef);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};
