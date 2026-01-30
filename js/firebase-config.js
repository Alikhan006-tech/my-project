// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-storage.js";
// Analytics is OPTIONAL
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-analytics.js";

// Your Firebase configuration (YES, paste this part)
const firebaseConfig = {
  apiKey: "AIzaSyC-7KLD_RJsz7Yc-LnY8_qc1ehggyPHCAI",
  authDomain: "molecular-glow.firebaseapp.com",
  projectId: "molecular-glow",
  storageBucket: "molecular-glow.firebasestorage.app",
  messagingSenderId: "1036788237836",
  appId: "1:1036788237836:web:1a1580f29a2f32188cd029",
  measurementId: "G-SG2QCWC882"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Analytics (optional – safe to keep)
export const analytics = getAnalytics(app);
