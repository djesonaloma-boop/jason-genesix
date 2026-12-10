/** Protection des routes administrateur GENESIX. */
import jwt from "jsonwebtoken";

export function verifyAdminCode(code) {
  const expected = process.env.GENESIX_ADMIN_CODE;
  if (!expected) throw new Error("GENESIX_ADMIN_CODE absent.");
  const a = Buffer.from(String(code ?? ""));
  const b = Buffer.from(String(expected));
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
export function createAdminToken() {
  const secret = process.env.ADMIN_JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("ADMIN_JWT_SECRET doit contenir au moins 32 caractères.");
  return jwt.sign({ role: "genesix-admin" }, secret, { expiresIn: "2h", issuer: "genesix-api" });
}
export function requireAdmin(req, res, next) {
  try {
    const secret = process.env.ADMIN_JWT_SECRET;
    if (!secret || secret.length < 32) return res.status(503).json({ success:false, message:"Administration non configurée." });
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : "";
    const payload = jwt.verify(token, secret, { issuer:"genesix-api" });
    if (payload.role !== "genesix-admin") throw new Error("Role invalide");
    req.admin = payload;
    next();
  } catch { return res.status(401).json({ success:false, message:"Session administrateur invalide ou expirée." }); }
}
