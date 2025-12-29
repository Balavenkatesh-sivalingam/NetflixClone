// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBxUp298Ijy66PvwzVIEyuQHt1GN1Vz4CU",
  authDomain: "netfilxclone-94468.firebaseapp.com",
  projectId: "netfilxclone-94468",
  storageBucket: "netfilxclone-94468.firebasestorage.app",
  messagingSenderId: "219359495102",
  appId: "1:219359495102:web:ae16479259c267f96b6fef",
  measurementId: "G-RMQ7ME1DVX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();

