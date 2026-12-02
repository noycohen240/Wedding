import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyC9S95E_EvOxwwD3q1X6D6i0g2Ey_Zwpbs",
    authDomain: "noy-and-nisin-wedding.firebaseapp.com",
    projectId: "noy-and-nisin-wedding",
    storageBucket: "noy-and-nisin-wedding.firebasestorage.app",
    messagingSenderId: "502837861614",
    appId: "1:502837861614:web:802444e5db92851d09e7ff"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage };