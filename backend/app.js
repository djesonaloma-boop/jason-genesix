
/**
 * GENESIX - Application API
 * Créé par Jason Aloma 🇨🇩
 */

import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import {
  adminAuth,
  adminDatabase
} from "./firebase.js";

import {
  isAdmin,
  requireAdmin
} from "./admin-config.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(express.json({
  limit: "1mb"
}));

app.use(express.urlencoded({
  extended: true,
  limit: "1mb"
}));

/* =================================
   CONFIGURATION CORS
================================= */

const allowedOrigins = (
  process.env.GENESIX_ALLOWED_ORIGINS || ""
)
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (
      !origin ||
      allowedOrigins.includes(origin)
    ) {
      return callback(null, true);
    }

    return callback(
      new Error("Origine non autorisée.")
    );
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ]
}));

/* =================================
   LIMITATION DES REQUÊTES
================================= */

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Trop de requêtes. Réessaie plus tard."
  }
});

app.use("/api", apiLimiter);

/* =================================
   AUTHENTIFICATION FIREBASE
================================= */

export async function authenticate(req, res, next) {
  try {
    const authorization = req.headers.authorization || "";

    if (!authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentification requise."
      });
    }

    const token = authorization.slice(7);

    const decoded = await adminAuth.verifyIdToken(token);

    req.user = {
      uid: decoded.uid,
      email: decoded.email || null,
      phoneNumber: decoded.phone_number || null
    };

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Session invalide ou expirée."
    });
  }
}

/* =================================
   ROUTE D'ACCUEIL API
================================= */

app.get("/api", (req, res) => {
  res.json({
    success: true,
    application: "GENESIX",
    creator: "Jason Aloma 🇨🇩",
    message: "Bienvenue sur l'API GENESIX.",
    version: "1.0.0",
    status: "online"
  });
});

/* =================================
   TEST DU SERVEUR
================================= */

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "healthy",
    timestamp: new Date().toISOString()
  });
});

/* =================================
   PROFIL UTILISATEUR
================================= */

app.get("/api/users/me", authenticate, async (req, res) => {
  try {
    const snapshot = await adminDatabase
      .ref(`users/${req.user.uid}`)
      .once("value");

    if (!snapshot.exists()) {
      return res.status(404).json({
        success: false,
        message: "Profil utilisateur introuvable."
      });
    }

    return res.json({
      success: true,
      user: snapshot.val()
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Impossible de récupérer le profil."
    });
  }
});

/* =================================
   RECHERCHE UTILISATEURS
================================= */

app.get("/api/users/search", authenticate, async (req, res) => {
  try {
    const query = String(req.query.q || "")
      .trim()
      .toLowerCase();

    if (query.length < 2 || query.length > 40) {
      return res.status(400).json({
        success: false,
        message: "Recherche invalide."
      });
    }

    const snapshot = await adminDatabase
      .ref("users")
      .orderByChild("usernameLower")
      .startAt(query)
      .endAt(query + "\uf8ff")
      .limitToFirst(20)
      .once("value");

    const users = [];

    snapshot.forEach(child => {
      if (child.key !== req.user.uid) {
        const user = child.val() || {};

        users.push({
          uid: child.key,
          username: user.username || "",
          displayName: user.displayName || "",
          photoURL: user.photoURL || null,
          online: user.online === true
        });
      }
    });

    return res.json({
      success: true,
      users
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Erreur pendant la recherche."
    });
  }
});

/* =================================
   ADMINISTRATION
================================= */

app.get(
  "/api/admin/check",
  authenticate,
  requireAdmin,
  (req, res) => {
    res.json({
      success: true,
      admin: true,
      uid: req.user.uid
    });
  }
);

/* =================================
   ROUTE 404
================================= */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route API introuvable."
  });
});

/* =================================
   GESTION DES ERREURS
================================= */

app.use((error, req, res, next) => {
  console.error("GENESIX API:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    success: false,
    message: "Une erreur interne est survenue."
  });
});

export default app;
