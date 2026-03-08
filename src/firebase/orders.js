import {
    collection,
    addDoc,
    onSnapshot,
    query,
    where,
    orderBy,
    doc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";
import { db } from "../firebase";

const ORDERS_COLLECTION = "orders";

// Place a new order
export const placeOrder = async (orderData) => {
    try {
        // Sanitize data: remove undefined values and ensure required fields
        const sanitizedData = {
            userId: orderData.userId || null,
            customerName: orderData.customerName || 'Anonymous',
            phone: orderData.phone || 'N/A',
            address: orderData.address || 'N/A',
            type: orderData.type || 'pickup',
            items: (orderData.items || []).map(item => ({
                name: item.name || 'Unknown Item',
                price: item.price || '$0.00',
                quantity: item.quantity || 1
            })),
            total: orderData.total || '$0.00',
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        const docRef = await addDoc(collection(db, ORDERS_COLLECTION), sanitizedData);
        // With persistence enabled, this resolves as soon as it's written locally
        return { id: docRef.id, error: null };
    } catch (error) {
        return { id: null, error: error.message };
    }
};

// Subscribe to orders for a specific user
export const subscribeToUserOrders = (userId, callback) => {
    const q = query(
        collection(db, ORDERS_COLLECTION),
        where("userId", "==", userId),
        orderBy("createdAt", "desc")
    );
    return onSnapshot(q, (snapshot) => {
        callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
};

// Subscribe to all orders (Admin)
export const subscribeToAllOrders = (callback) => {
    const q = query(collection(db, ORDERS_COLLECTION), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
        callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
        console.error("Firestore Orders Subscription Error:", error);
    });
};

// Update order status
export const updateOrderStatus = async (orderId, status) => {
    try {
        const docRef = doc(db, ORDERS_COLLECTION, orderId);
        await updateDoc(docRef, { status });
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

// Delete an order
export const deleteOrder = async (orderId) => {
    try {
        const docRef = doc(db, ORDERS_COLLECTION, orderId);
        await deleteDoc(docRef);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};
