import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBgkhNG45_TXZf2iBVjx7xhnf0xBsv-fps",
  authDomain: "ticket-82d3e.firebaseapp.com",
  projectId: "ticket-82d3e",
  storageBucket: "ticket-82d3e.appspot.com",
  messagingSenderId: "423733808109",
  appId: "1:423733808109:android:b6b676ea25fa6b7cec75e4",
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

