// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "react-life-time-chatapp.firebaseapp.com",
  projectId: "react-life-time-chatapp",
  storageBucket: "react-life-time-chatapp.firebasestorage.app",
  messagingSenderId: "425100798495",
  appId: "1:425100798495:web:7786639a073dcc5805c32a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
