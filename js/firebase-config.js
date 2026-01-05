// Import Firebase SDKs (Using the CDN method for simple HTML apps)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// YOUR ACTUAL KEYS
const firebaseConfig = {
  apiKey: "AIzaSyBEcBGflGs7mUnTX0od_s4n9JXivSleQ1I",
  authDomain: "snackzilla-app.firebaseapp.com",
  projectId: "snackzilla-app",
  storageBucket: "snackzilla-app.firebasestorage.app",
  messagingSenderId: "508074462800",
  appId: "1:508074462800:web:385be9b985caecbb5e0b55"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Export database functions so other files can use them
export { db, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc };