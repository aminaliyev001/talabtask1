import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCfy8bAc-GcPZcLZpmEwwEklzcb6EYkxvY",
  authDomain: "talabtest1.firebaseapp.com",
  projectId: "talabtest1",
  storageBucket: "talabtest1.firebasestorage.app",
  messagingSenderId: "180367791485",
  appId: "1:180367791485:web:2ab7be442891c6f68c2814",
  measurementId: "G-S52NL4HDWD"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);