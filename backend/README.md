# GENESIX — Application complète Firebase + API
Créé par Jason Aloma 🇨🇩

## Architecture fusionnée
Ce dossier rassemble les pages du ZIP GENESIX corrigé, le backend Node/Express, le point d'entrée Vercel et les fichiers database.

- Firebase Authentication : création et connexion des comptes.
- Cloud Firestore : profils `users/{uid}`, discussions, statuts et appels utilisés par les pages HTML.
- Realtime Database : conservée pour les fonctions annexes qui l'utilisent déjà.
- Firebase Admin : réservé au serveur, jamais dans les pages HTML.
- API : connexion admin, statistiques, liste des utilisateurs, activation/désactivation et synchronisation de profil.

## Configuration Firebase
Le module client `assets/js/firebase.js` contient la configuration web du projet `genesix-81b12`. Dans Firebase Console :
1. Activer Authentication > Email/Password.
2. Créer Cloud Firestore.
3. Publier `firestore.rules` dans Firestore > Rules.
4. Publier `database.rules.json` dans Realtime Database > Rules si ce service est utilisé.
5. Ajouter le domaine Vercel dans Authentication > Settings > Authorized domains.

## Configuration serveur obligatoire
Dans Vercel > Settings > Environment Variables, ajouter :
- `FIREBASE_PROJECT_ID` = `genesix-81b12`
- `FIREBASE_DATABASE_URL` = URL exacte de ta Realtime Database, si tu l’as créée
- `FIREBASE_SERVICE_ACCOUNT_JSON` = contenu JSON complet du compte de service téléchargé depuis le projet genesix-81b12 > Project settings > Service accounts.
- `GENESIX_ADMIN_CODE` = `1009200700`
- `ADMIN_JWT_SECRET` = secret aléatoire privé d'au moins 32 caractères.
- `GENESIX_ALLOWED_ORIGINS` = URL exacte du site, par exemple `https://genesix-xxxxx.vercel.app`.

Ne jamais mettre le JSON du compte de service dans TrebEdit/public, HTML, JavaScript client ou GitHub. Le code admin est aussi gardé côté serveur uniquement.

## Déploiement
Le dossier contenant `package.json`, `vercel.json`, `api/`, `backend/` et les pages HTML doit être la racine du projet Vercel. Vercel installe les dépendances et expose les routes `/api/...`.
Pour lancer dans un environnement Node.js : `npm install` puis `npm start`. TrebEdit sert à éditer les fichiers, pas à exécuter le serveur Node/Express lui-même.

## API
- `GET /api/health`
- `POST /api/users/profile` — Firebase ID token dans `Authorization: Bearer ...`, données de profil dans le JSON.
- `POST /api/admin/login` — `{ "code": "..." }`; retourne un JWT admin valable 2 heures.
- `GET /api/admin/stats` — JWT admin requis.
- `GET /api/admin/users?limit=50` — JWT admin requis.
- `PATCH /api/admin/users/{uid}/status` — JWT admin requis, corps `{ "active": false }` ou `true`.

## Inscription des pages HTML
`register.html` crée l'utilisateur via Firebase Authentication et écrit son profil directement dans Firestore `users/{uid}`. En cas d'ancienne tentative où Auth a réussi mais Firestore a échoué, le code tente de réparer le profil si le même utilisateur se reconnecte avec le bon mot de passe. La redirection après succès est `discussions.html`.
L'API `/api/users/profile` est une route serveur supplémentaire; elle n'est pas requise par le flux actuel d'inscription. Ne pas la considérer comme un substitut à l'activation d'Authentication et à la création de Firestore.

## À savoir
- Le backend est intégré au projet mais ne peut pas se connecter sans compte de service Firebase Admin fourni dans les variables Vercel.
- Le code source client ne peut pas prouver qu'une inscription réelle fonctionne; tester après déploiement avec un nouvel email.
- Le fichier `conversation.html` n'était pas dans l'archive corrigée reçue; certains liens de conversation peuvent donc rester sans page cible.
- Les règles Firestore doivent être ajustées si tu ajoutes des fonctionnalités avec d'autres chemins de données.
