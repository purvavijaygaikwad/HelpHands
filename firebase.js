
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDfh9y-8a_71AgY-_GtAl3qBDJtmLpm9KE",
    authDomain: "helphands-1cf69.firebaseapp.com",
    projectId: "helphands-1cf69",
    storageBucket: "helphands-1cf69.firebasestorage.app",
    messagingSenderId: "139617656169",
    appId: "1:139617656169:web:d37c92627fb5a0360cb1f8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

console.log("HelpHands Firebase connected successfully!");
