import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "./src/firebase.js";

const MENU_COLLECTION = "menu";

async function clearMenu() {
    console.log("🗑️ Clearing menu items...");
    try {
        const querySnapshot = await getDocs(collection(db, MENU_COLLECTION));
        const deletePromises = querySnapshot.docs.map(document => 
            deleteDoc(doc(db, MENU_COLLECTION, document.id))
        );
        
        await Promise.all(deletePromises);
        console.log(`✅ Deleted ${querySnapshot.size} items.`);
        console.log("✨ Menu is now empty!");
    } catch (error) {
        console.error("❌ Error clearing menu:", error);
    }
}

clearMenu();
