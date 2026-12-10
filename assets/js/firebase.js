/**
 * GENESIX — Configuration Firebase partagée
 * Projet : davbot-v2
 * Créé par Jason Aloma 🇨🇩
 */
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signOut,
  sendPasswordResetEmail, sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getDatabase, ref, get, set, update, remove, push, onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

export const firebaseConfig = {
  apiKey: "AIzaSyARfWqt9-e7n9rA0ga7oFe4ovVBQMfSqrQ",
  authDomain: "davbot-v2.firebaseapp.com",
  databaseURL: "https://davbot-v2-default-rtdb.firebaseio.com",
  projectId: "davbot-v2",
  storageBucket: "davbot-v2.firebasestorage.app",
  messagingSenderId: "985135112738",
  appId: "1:985135112738:web:fb66e5f5d7f9f912d7607b",
  measurementId: "G-5S0NQQ85RK"
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

export {
  ref, get, set, update, remove, push, onValue,
  onAuthStateChanged, signOut, sendPasswordResetEmail, sendEmailVerification
};
