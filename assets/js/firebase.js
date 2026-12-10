/**
 * GENESIX — Configuration Firebase partagée
 * Projet : genesix-81b12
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
  apiKey: "AIzaSyC27jn9ieCDcncnhC0FTrhVpgcppGeVDPY",
  authDomain: "genesix-81b12.firebaseapp.com",
  projectId: "genesix-81b12",
  storageBucket: "genesix-81b12.firebasestorage.app",
  messagingSenderId: "510952368030",
  appId: "1:510952368030:web:fb66e5f5d7f9f912d7607b",
  measurementId: "G-9WG19JG7RC"
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
// La configuration Web fournie ne contient pas databaseURL.
// L'authentification et Firestore fonctionnent sans Realtime Database.
// Pour activer les pages utilisant Realtime Database, ajoute l'URL réelle
// de la base dans firebaseConfig.databaseURL après l'avoir copiée depuis Firebase Console.
export const db = firebaseConfig.databaseURL ? getDatabase(app) : null;

export {
  ref, get, set, update, remove, push, onValue,
  onAuthStateChanged, signOut, sendPasswordResetEmail, sendEmailVerification
};
