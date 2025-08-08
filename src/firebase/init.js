import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // ← 用于后续 Firestore 使用

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCBUMl8Gziup5MwdqapiW5KDgvXrJiFTsE",
  authDomain: "lab7-6bf28.firebaseapp.com",
  projectId: "lab7-6bf28",
  storageBucket: "lab7-6bf28.firebasestorage.app",
  messagingSenderId: "1081996125993",
  appId: "1:1081996125993:web:6a673851dfe789bdc6b938"
};



// Initialize Firebase
initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore()

export default db