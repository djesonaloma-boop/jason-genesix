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
  requireAdmin
} from "./admin-config.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(express.json({
  limit: "1mb"
}));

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
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ]
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Trop de requêtes. Réessayez plus tard."
  }
});

app.use("/api", limiter);

/* ==============================
   AUTHENTIFICATION
============================== */

async function authenticate(req, res, next) {
  try {
    const authorization = req.headers.authorization || "";

    if (!authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentification requise."
      });
    }

    const token = authorization.slice(7);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token manquant."
      });
    }

    const decoded = await adminAuth.verifyIdToken(token);

    req.user = {
      uid: decoded.uid,
      email: decoded.email || null,
      phoneNumber: decoded.phone_number || null
    };

    next();

  } catch (error) {
    console.error("Auth error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Session invalide ou expirée."
    });
  }
}

/* ==============================
   RÉPONSE D'ERREUR
============================== */

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

/* ==============================
   ACCUEIL API
============================== */

app.get("/api", (req, res) => {
  res.json({
    success: true,
    application: "GENESIX",
    creator: "Jason Aloma 🇨🇩",
    version: "1.0.0",
    message: "GENESIX API opérationnelle."
  });
});

/* ==============================
   TEST DU SERVEUR
============================== */

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    server: "online",
    application: "GENESIX",
    database: "Firebase Realtime Database",
    timestamp: new Date().toISOString()
  });
});

/* ==============================
   UTILISATEUR CONNECTÉ
============================== */

app.get(
  "/api/auth/me",
  authenticate,
  async (req, res) => {
    try {
      const snapshot = await adminDatabase
        .ref(`users/${req.user.uid}`)
        .get();

      if (!snapshot.exists()) {
        return res.status(404).json({
          success: false,
          message: "Profil utilisateur introuvable."
        });
      }

      res.json({
        success: true,
        user: {
          uid: req.user.uid,
          ...snapshot.val()
        }
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Impossible de charger le profil."
      });
    }
  }
);

/* ==============================
   MODIFIER SON PROFIL
============================== */

app.patch(
  "/api/users/me",
  authenticate,
  async (req, res) => {
    try {
      const allowedFields = [
        "prenom",
        "nom",
        "username",
        "photo",
        "bio",
        "ville"
      ];

      const updates = {};

      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          if (
            typeof req.body[field] !== "string" ||
            req.body[field].length > 500
          ) {
            return res.status(400).json({
              success: false,
              message: `Champ invalide : ${field}`
            });
          }

          updates[field] = req.body[field].trim();
        }
      }

      if (Object.keys(updates).length === 0) {
        return res.status(400).json({
          success: false,
          message: "Aucune modification fournie."
        });
      }

      updates.updatedAt =
        admin.database.ServerValue.TIMESTAMP;

      await adminDatabase
        .ref(`users/${req.user.uid}`)
        .update(updates);

      res.json({
        success: true,
        message: "Profil mis à jour.",
        updates
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Erreur pendant la modification."
      });
    }
  }
);

/* ==============================
   LISTE UTILISATEURS ADMIN
============================== */

app.get(
  "/api/admin/users",
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      const snapshot = await adminDatabase
        .ref("users")
        .get();

      const users = [];

      if (snapshot.exists()) {
        snapshot.forEach(child => {
          const user = child.val();

          users.push({
            uid: child.key,
            prenom: user.prenom || "",
            nom: user.nom || "",
            username: user.username || "",
            photo: user.photo || "",
            ville: user.ville || "",
            createdAt: user.createdAt || null,
            active: user.active !== false
          });
        });
      }

      res.json({
        success: true,
        total: users.length,
        users
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Impossible de récupérer les utilisateurs."
      });
    }
  }
);

/* ==============================
   ERREUR 404
============================== */

app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route API introuvable."
  });
});

/* ==============================
   ERREURS GLOBALES
============================== */

app.use((error, req, res, next) => {
  console.error("GENESIX ERROR:", error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    success: false,
    message: "Une erreur interne est survenue."
  });
});

export default app;
