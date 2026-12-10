/** GENESIX — Firebase Admin (serveur uniquement) */
import admin from "firebase-admin";
import { readFileSync } from "node:fs";

function readServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    try { return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON); }
    catch { throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON invalide."); }
  }
  try {
    return JSON.parse(readFileSync(new URL("./serviceAccountKey.json", import.meta.url), "utf8"));
  } catch { return null; }
}

export function getFirebaseAdmin() {
  if (admin.apps.length) return admin;
  const serviceAccount = readServiceAccount();
  if (!serviceAccount) throw new Error("Compte de service Firebase Admin manquant.");
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    ...(process.env.FIREBASE_DATABASE_URL ? { databaseURL: process.env.FIREBASE_DATABASE_URL } : {}),
    projectId: process.env.FIREBASE_PROJECT_ID || "genesix-81b12"
  });
  return admin;
}
export function getAuth() { return getFirebaseAdmin().auth(); }
export function getFirestore() { return getFirebaseAdmin().firestore(); }
export function getDatabase() { return getFirebaseAdmin().database(); }
export default admin;
