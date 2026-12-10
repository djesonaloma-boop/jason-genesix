# Connexion Firebase de GENESIX

Projet ciblé : **davbot-v2**. Les pages web de cette archive utilisent Firebase Authentication, **Cloud Firestore** pour les comptes/discussions/statuts/appels, et **Realtime Database** pour plusieurs réglages et fonctions annexes. Le module partagé `assets/js/firebase.js` centralise la configuration Realtime Database.

## À faire dans Firebase Console
1. Ouvre le projet `davbot-v2`.
2. Authentication → Sign-in method → active **Email/Password**.
3. Firestore Database → Create database (mode production).
4. Ouvre Firestore → Rules et colle le contenu de `firestore.rules`, puis clique **Publish**.
5. Ouvre Realtime Database → Rules et colle `database.rules.json`, puis clique **Publish**.
6. Dans Authentication → Settings → Authorized domains, ajoute le domaine de ton hébergement (ex. `genesix-xxxxx.vercel.app`) et `localhost` pour les tests locaux si nécessaire.
7. Héberge le dossier complet sur Vercel ou un hébergeur HTTPS. Les modules Firebase chargés depuis `gstatic` nécessitent Internet.

## Fonctionnement corrigé
- Toutes les pages Firebase trouvées dans le ZIP pointent maintenant vers `davbot-v2`.
- L'inscription crée l'utilisateur dans Firebase Auth puis son document `users/{uid}` dans Firestore.
- Si une ancienne tentative a créé Auth mais pas le profil Firestore, une nouvelle tentative avec le même email et mot de passe répare le profil manquant.
- Si la création du profil échoue juste après une nouvelle création Auth, le code tente de supprimer le compte Auth incomplet afin d'éviter un email bloqué.
- Après inscription ou connexion, l'utilisateur est envoyé vers `discussions.html`.
- Les liens `contact.html` ont été corrigés vers le vrai fichier `contacts.html`.

## Important
La configuration web Firebase (apiKey, appId, etc.) identifie le projet mais ne crée pas les services. Il faut activer Authentication et créer Firestore dans la console. Ne mets jamais une clé de compte de service Firebase Admin dans un fichier HTML.

Le fichier `conversation.html` n'était pas présent dans l'archive d'origine : les liens de discussion peuvent donc encore mener à une page manquante tant que cette page n'a pas été créée. Cet ensemble corrige la connexion Firebase des pages présentes, mais ne prétend pas compléter les pages absentes.


## Fichiers Firebase ajoutés
- `assets/js/firebase.js` : module partagé pour les pages qui utilisent Realtime Database.
- `firestore.rules` : règles Firestore.
- `database.rules.json` : règles Realtime Database.
