// Connection to your Firebase project (values from Project settings → General → Your apps)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCmemOXivPgzKWsRLwfvplVqxG2ZY1MJF0",
  authDomain: "freshbite-bc6d2.firebaseapp.com",
  projectId: "freshbite-bc6d2",
  storageBucket: "freshbite-bc6d2.firebasestorage.app",
  messagingSenderId: "90654078742",
  appId: "1:90654078742:web:40fd2e1389d1659e244237",
  measurementId: "G-1QF9X2634M"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
