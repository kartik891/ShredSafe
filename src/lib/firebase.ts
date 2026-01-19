// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // ✅ Firestore added

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDQTMQKKQk2HCqtZVmtlPSLmSBToLmOIB0",
  authDomain: "shredsafe-13846.firebaseapp.com",
  projectId: "shredsafe-13846",
  storageBucket: "shredsafe-13846.firebasestorage.app",
  messagingSenderId: "241091539335",
  appId: "1:241091539335:web:96cb58d95895543273e322",
  measurementId: "G-JP1EF4BHRX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Analytics (only if supported in environment, avoids errors in Node/Vite SSR)
let analytics: ReturnType<typeof getAnalytics> | null = null;
isSupported().then((yes) => {
  if (yes) analytics = getAnalytics(app);
});

// ✅ Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// ✅ Firestore
export const db = getFirestore(app);
