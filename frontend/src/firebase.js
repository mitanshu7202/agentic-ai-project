// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
 authDomain: "automate-demo-ad8c8.firebaseapp.com",
  projectId: "automate-demo-ad8c8",
  storageBucket: "automate-demo-ad8c8.firebasestorage.app",
  messagingSenderId: "1027036909138",
  appId: "1:1027036909138:web:8b2322121b96c05c8ad98b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

