import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCZbQpsQ-VFUOnumkRf35a-TvqDR0Vp45U",
  authDomain: "appetec-c80f0.firebaseapp.com",
  projectId: "appetec-c80f0",
  storageBucket: "appetec-c80f0.firebasestorage.app",
  messagingSenderId: "203544173674",
  appId: "1:203544173674:web:1d8ff616f768981a93fe13",
  measurementId: "G-PTR18TWE60"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);