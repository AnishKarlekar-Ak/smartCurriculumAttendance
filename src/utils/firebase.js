// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBw3LMfVM1IfNqa4R3PjqQkJ9EgrQKfGWE",
  authDomain: "academic-managementsih.firebaseapp.com",
  projectId: "academic-managementsih",
  storageBucket: "academic-managementsih.firebasestorage.app",
  messagingSenderId: "774904270523",
  appId: "1:774904270523:web:dc920afdbaabba7a55239e",
  measurementId: "G-LZ8ZRFLV3C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);