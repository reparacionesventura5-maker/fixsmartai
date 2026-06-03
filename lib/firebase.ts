import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDFV4axkSisAquNTgbbGnTIE7hPEqbkPpg",
  authDomain: "fixsmart-ai-a63a8.firebaseapp.com",
  projectId: "fixsmart-ai-a63a8",
  storageBucket: "fixsmart-ai-a63a8.firebasestorage.app",
  messagingSenderId: "933099220339",
  appId: "1:933099220339:web:f2e46a1094f09966e62906",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

export default app;
