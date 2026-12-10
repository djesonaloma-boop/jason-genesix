/**
 * GENESIX - Serveur
 * Créé par Jason Aloma 🇨🇩
 */

import "dotenv/config";

import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("GENESIX BACKEND");
  console.log("Créé par Jason Aloma 🇨🇩");
  console.log("--------------------------------");
  console.log(`Serveur : http://localhost:${PORT}`);
  console.log(`API : http://localhost:${PORT}/api`);
  console.log("--------------------------------");
});
