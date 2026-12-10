
# GENESIX - Backend

**Créé par Jason Aloma 🇨🇩**

GENESIX est une application de messagerie instantanée inspirée des applications modernes de communication.

## 1. Technologies

- Node.js
- Express.js
- Firebase Admin SDK
- Firebase Authentication
- Firebase Realtime Database
- Firebase Storage
- Helmet
- CORS
- Express Rate Limit

## 2. Structure

```text
backend/
├── firebase.js
├── serveur.js
├── admin-config.js
├── app.js
└── README.md
```

## 3. Installation

À la racine du projet :

```bash
npm install
```

## 4. Configuration Firebase

Créer un compte de service Firebase dans :

Firebase Console
> Paramètres du projet
> Comptes de service
> Générer une nouvelle clé privée.

Ne jamais publier cette clé.

## 5. Variables d'environnement

Configurer les variables suivantes :

```env
FIREBASE_PROJECT_ID=genesix-81b12
FIREBASE_CLIENT_EMAIL=TON_EMAIL_SERVICE
FIREBASE_PRIVATE_KEY="TA_CLE_PRIVEE"
FIREBASE_DATABASE_URL=URL_DE_TA_REALTIME_DATABASE

GENESIX_ADMIN_UIDS=UID_ADMIN
GENESIX_ALLOWED_ORIGINS=https://ton-domaine.vercel.app
PORT=3000
```

## 6. Démarrage local

```bash
npm start
```

Le serveur sera accessible sur :

http://localhost:3000

## 7. Routes disponibles

| Méthode | Route | Accès |
|---------|-------|-------|
| GET | /api | Public |
| GET | /api/health | Public |
| GET | /api/users/me | Connecté |
| GET | /api/users/search | Connecté |
| GET | /api/admin/check | Admin |

## 8. Authentification

Les routes protégées nécessitent un jeton Firebase ID :

```http
Authorization: Bearer FIREBASE_ID_TOKEN
```

## 9. Sécurité

- Vérification des jetons Firebase.
- Contrôle des administrateurs.
- Limitation des requêtes.
- Protection des en-têtes HTTP.
- Contrôle des origines CORS.
- Clés privées conservées côté serveur.

## 10. Déploiement

Le déploiement de production utilise Vercel.

Le point d'entrée serverless est :

```text
api/index.js
```

## 11. Auteur

GENESIX

Créé par Jason Aloma 🇨🇩

Kinshasa - RDC
