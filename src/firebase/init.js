// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBkLbBYpIecewrJqOnSgsms_drQClxc-5M",
  authDomain: "fit5032-ab178.firebaseapp.com",
  projectId: "fit5032-ab178",
  storageBucket: "fit5032-ab178.firebasestorage.app",
  messagingSenderId: "661029141314",
  appId: "1:661029141314:web:991e67c7c47b69ee01a6db"
};

// Initialize Firebase
initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore();

export default db;
