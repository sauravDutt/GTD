// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA7GIMEdHQ6M_1Wo6qn0quQO1Zrhh-IkpI",
  authDomain: "good-time-design.firebaseapp.com",
  projectId: "good-time-design",
  storageBucket: "good-time-design.firebasestorage.app",
  messagingSenderId: "329594936333",
  appId: "1:329594936333:web:1fc62e8b9c3098fc9d4944",
  measurementId: "G-HF516Z9MSX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export {auth, googleProvider, db};