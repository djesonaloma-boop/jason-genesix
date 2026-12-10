
/**
 * GENESIX - Serveur Backend
 * Créé par Jason Aloma 🇨🇩
 */

import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

const HOST = "0.0.0.0";

let server;

/**
 * Démarrage du serveur
 */
function startServer() {
  server = app.listen(PORT, HOST, () => {
    console.log("--------------------------------");
    console.log("       GENESIX BACKEND");
    console.log("--------------------------------");
    console.log("Créateur : Jason Aloma 🇨🇩");
    console.log(`Port : ${PORT}`);
    console.log(`Adresse : http://localhost:${PORT}`);
    console.log("Statut : SERVEUR ACTIF");
    console.log("--------------------------------");
  });
}

/**
 * Arrêt propre du serveur
 */
function shutdown(signal) {
  console.log(`\nGENESIX : arrêt demandé (${signal}).`);

  if (!server) {
    process.exit(0);
    return;
  }

  server.close(() => {
    console.log("GENESIX : serveur arrêté.");
    process.exit(0);
  });

  setTimeout(() => {
    process.exit(1);
  }, 10000).unref();
}

/**
 * Gestion des erreurs critiques
 */
process.on("uncaughtException", error => {
  console.error("Erreur critique :", error);
  shutdown("uncaughtException");
});

process.on("unhandledRejection", error => {
  console.error("Promesse rejetée :", error);
});

/**
 * Signaux système
 */
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

startServer();

export { server };
