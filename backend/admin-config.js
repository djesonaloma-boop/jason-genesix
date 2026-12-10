
/**
 * GENESIX - Administration Configuration
 * Créé par Jason Aloma 🇨🇩
 */

const adminUIDs = (
  process.env.GENESIX_ADMIN_UIDS || ""
)
  .split(",")
  .map(uid => uid.trim())
  .filter(Boolean);

/**
 * Vérifier si un utilisateur est administrateur.
 */
export function isAdmin(uid) {
  if (!uid || typeof uid !== "string") {
    return false;
  }

  return adminUIDs.includes(uid);
}

/**
 * Liste des administrateurs autorisés.
 */
export function getAdminUIDs() {
  return [...adminUIDs];
}

/**
 * Middleware de protection administrateur.
 */
export function requireAdmin(req, res, next) {
  const uid = req.user?.uid;

  if (!uid || !isAdmin(uid)) {
    return res.status(403).json({
      success: false,
      error: "ACCESS_DENIED",
      message: "Accès réservé aux administrateurs GENESIX."
    });
  }

  next();
}

/**
 * Informations sur les permissions.
 */
export const ADMIN_PERMISSIONS = Object.freeze([
  "users.read",
  "users.manage",
  "messages.moderate",
  "groups.manage",
  "reports.manage",
  "settings.manage"
]);

export default {
  isAdmin,
  getAdminUIDs,
  requireAdmin,
  ADMIN_PERMISSIONS
};
