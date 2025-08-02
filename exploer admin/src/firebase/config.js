import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// Replace these values with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyAi6b55FPXjpGUo_IAY8L5yC8HIeUHXX2A",
  authDomain: "explorere-4b12d.firebaseapp.com",
  projectId: "explorere-4b12d",
  storageBucket: "explorere-4b12d.firebasestorage.app",
  messagingSenderId: "614465280927",
  appId: "1:614465280927:web:ba1d06a540b882e9e2fbaa",
  measurementId: "G-X5F81MXP8Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

