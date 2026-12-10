/**
 * GENESIX - Administration
 * Créé par Jason Aloma 🇨🇩
 */

const adminUIDs = (
  process.env.GENESIX_ADMIN_UIDS || ""
)
  .split(",")
  .map(uid => uid.trim())
  .filter(Boolean);

export function isAdmin(uid) {
  return Boolean(
    uid && adminUIDs.includes(uid)
  );
}

export function requireAdmin(req, res, next) {
  if (!req.user || !isAdmin(req.user.uid)) {
    return res.status(403).json({
      success: false,
      message: "Accès réservé aux administrateurs."
    });
  }

  next();
}
