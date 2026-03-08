import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    limit,
    doc,
    deleteDoc,
    where,
    updateDoc
} from "firebase/firestore";
import { db } from "../firebase";

const REVIEWS_COLLECTION = "reviews";

// Submit a review
export const submitReview = async (reviewData) => {
    try {
        const docRef = await addDoc(collection(db, REVIEWS_COLLECTION), {
            ...reviewData,
            isApproved: false, // Default to unapproved
            createdAt: new Date().toISOString()
        });
        return { id: docRef.id, error: null };
    } catch (error) {
        return { id: null, error: error.message };
    }
};

// Subscribe to all reviews (Admin only)
export const subscribeToReviews = (callback, count = 50) => {
    const q = query(
        collection(db, REVIEWS_COLLECTION),
        orderBy("createdAt", "desc"),
        limit(count)
    );
    return onSnapshot(q, (snapshot) => {
        callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
        console.error("Firestore Reviews Subscription Error:", error);
    });
};

// Subscribe to latest approved reviews (Public site)
export const subscribeToApprovedReviews = (callback, count = 10) => {
    const q = query(
        collection(db, REVIEWS_COLLECTION),
        where("isApproved", "==", true),
        orderBy("createdAt", "desc"),
        limit(count)
    );
    return onSnapshot(q, (snapshot) => {
        callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
};

// Update review status (Admin only)
export const updateReviewStatus = async (id, isApproved) => {
    try {
        const docRef = doc(db, REVIEWS_COLLECTION, id);
        await updateDoc(docRef, { isApproved });
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

// Delete a review (Admin only)
export const deleteReview = async (id) => {
    try {
        const docRef = doc(db, REVIEWS_COLLECTION, id);
        await deleteDoc(docRef);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};
