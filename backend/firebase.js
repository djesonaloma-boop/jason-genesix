/**
 * GENESIX - Firebase Admin
 * Créé par Jason Aloma 🇨🇩
 */

import admin from "firebase-admin";

let serviceAccount;

try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    serviceAccount = JSON.parse(
      process.env.FIREBASE_SERVICE_ACCOUNT
    );
  }
} catch (error) {
  throw new Error(
    "FIREBASE_SERVICE_ACCOUNT contient un JSON invalide."
  );
}

if (!admin.apps.length) {
  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: process.env.FIREBASE_DATABASE_URL
    });
  } else if (process.env.FIREBASE_DATABASE_URL) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      databaseURL: process.env.FIREBASE_DATABASE_URL
    });
  } else {
    throw new Error(
      "Configuration Firebase manquante."
    );
  }
}

export const adminAuth = admin.auth();

export const adminDatabase = admin.database();

export { admin };
