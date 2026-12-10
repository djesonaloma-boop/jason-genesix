
/**
 * GENESIX - Firebase Admin Configuration
 * Créé par Jason Aloma 🇨🇩
 */

import admin from "firebase-admin";

const requiredEnv = [
  "FIREBASE_PROJECT_ID",
  "FIREBASE_CLIENT_EMAIL",
  "FIREBASE_PRIVATE_KEY",
  "FIREBASE_DATABASE_URL"
];

const missing = requiredEnv.filter(
  key => !process.env[key]
);

if (missing.length > 0) {
  throw new Error(
    `Variables Firebase manquantes : ${missing.join(", ")}`
  );
}

const privateKey = process.env.FIREBASE_PRIVATE_KEY
  .replace(/\\n/g, "\n");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey
    }),
    databaseURL: process.env.FIREBASE_DATABASE_URL
  });
}

export const adminAuth = admin.auth();

export const adminDatabase = admin.database();

export const adminStorage = admin.storage();

export { admin };

export default admin;
