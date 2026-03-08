import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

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

async function listMenu() {
    try {
        const querySnapshot = await getDocs(collection(db, "menu"));
        console.log("--- Current Menu Items ---");
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            console.log(`ID: ${doc.id} | Name: ${data.name} | Image: ${data.image}`);
        });
        process.exit(0);
    } catch (error) {
        console.error("Error listing menu:", error);
        process.exit(1);
    }
}

listMenu();
