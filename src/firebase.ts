import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {

  apiKey: "AIzaSyAT7qpu5NT5YCQbSGL7HgBi-aCETkdmkbQ",

  authDomain: "bullmasterauto.firebaseapp.com",

  projectId: "bullmasterauto",

  storageBucket: "bullmasterauto.firebasestorage.app",

  messagingSenderId: "77010216589",

  appId: "1:77010216589:web:a117c4303e0c490874e4c4",

  measurementId: "G-EEPL3S88LM"

};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();