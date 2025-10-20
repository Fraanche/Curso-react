import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBcUlWHBAE7XcK6UWX8DJeGJa7TeBuCXrA",
  authDomain: "apiarios-el-toti.firebaseapp.com",
  projectId: "apiarios-el-toti",
  storageBucket: "apiarios-el-toti.firebasestorage.app",
  messagingSenderId: "197788966681",
  appId: "1:197788966681:web:92cd2f6353be8da9b7ef88",
  measurementId: "G-ZJHMXENJL9",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
