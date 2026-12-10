# Connexion Firebase de GENESIX

Projet cible : **genesix-81b12**. La configuration Web ci-dessous est celle fournie par Jason Aloma. Firebase Authentication et Cloud Firestore sont utilisés pour l'inscription et les profils. Certaines pages utilisent aussi Realtime Database, qui nécessite une URL de base distincte.

## Configuration Web installée
- apiKey : `AIzaSyC27jn9ieCDcncnhC0FTrhVpgcppGeVDPY`
- authDomain : `genesix-81b12.firebaseapp.com`
- projectId : `genesix-81b12`
- storageBucket : `genesix-81b12.firebasestorage.app`
- messagingSenderId : `510952368030`
- appId : `1:510952368030:web:f4eafb07b6504008a4588f`
- measurementId : `G-9WG19JG7RC`

## À activer dans Firebase Console
1. Ouvre le projet `genesix-81b12`.
2. Authentication → Sign-in method → active **Email/Password**.
3. Crée Cloud Firestore.
4. Publie le contenu de `firestore.rules` dans Firestore → Rules.
5. Ajoute le domaine du site dans Authentication → Settings → Authorized domains.
6. Si tu utilises les fonctions Realtime Database, crée cette base puis copie son URL exacte depuis Firebase Console. Ajoute-la dans `assets/js/firebase.js` comme `databaseURL` et dans Vercel comme `FIREBASE_DATABASE_URL`. Ne devine pas l'URL : elle dépend de la région de la base.

## Backend / Vercel
Dans Vercel > Settings > Environment Variables :
- `FIREBASE_PROJECT_ID` = `genesix-81b12`
- `FIREBASE_SERVICE_ACCOUNT_JSON` = JSON complet du compte de service téléchargé depuis le projet **genesix-81b12** (pas celui d'un autre projet).
- `FIREBASE_DATABASE_URL` = URL exacte de Realtime Database, uniquement si cette base est activée et utilisée.
- `GENESIX_ADMIN_CODE` = `1009200700`
- `ADMIN_JWT_SECRET` = secret aléatoire privé d'au moins 32 caractères.
- `GENESIX_ALLOWED_ORIGINS` = URL exacte du site hébergé.

Ne mets jamais le compte de service dans TrebEdit/public, HTML, JavaScript client ou GitHub. Après avoir modifié les variables, redéploie le projet.

## Inscription
`register.html` crée le compte dans Firebase Authentication puis le profil dans Cloud Firestore (`users/{uid}`). L'authentification ne nécessite pas Realtime Database. Après succès, l'utilisateur est redirigé vers `discussions.html`.
