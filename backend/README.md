# GENESIX BACKEND

Créé par Jason Aloma 🇨🇩

## Technologies

- Node.js
- Express
- Firebase Admin
- Firebase Realtime Database
- Firebase Authentication
- Vercel

## Installation

npm install

## Configuration

Créer un fichier .env à la racine.

Configurer :

FIREBASE_SERVICE_ACCOUNT=
FIREBASE_DATABASE_URL=
GENESIX_ADMIN_UIDS=
GENESIX_ALLOWED_ORIGINS=
PORT=3000

## Démarrer

npm start

## API

GET /api
GET /api/health
GET /api/auth/me
PATCH /api/users/me
GET /api/admin/users

Les routes protégées nécessitent :

Authorization: Bearer FIREBASE_ID_TOKEN

## Déploiement

Configurer les variables d'environnement dans Vercel.

Ne jamais publier les clés privées Firebase.
