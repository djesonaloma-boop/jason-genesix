/** GENESIX API — Firestore est la base principale des profils, chats, statuts et appels. */
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { getAuth, getFirestore } from "./firebase.js";
import { verifyAdminCode, createAdminToken, requireAdmin } from "./admin-config.js";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit:"1mb" }));
const origins = (process.env.GENESIX_ALLOWED_ORIGINS || "").split(",").map(x=>x.trim()).filter(Boolean);
app.use(cors({ origin(origin, cb) {
  if (!origin || origins.length === 0 || origins.includes(origin)) return cb(null,true);
  return cb(new Error("Origine non autorisée."));
}, methods:["GET","POST","PATCH","OPTIONS"], allowedHeaders:["Content-Type","Authorization"] }));
const loginLimiter = rateLimit({ windowMs:15*60*1000, limit:5, standardHeaders:"draft-7", legacyHeaders:false });

app.get("/api/health", (req,res)=>res.json({success:true,app:"GENESIX API",status:"online",database:"Cloud Firestore"}));

// Synchronisation facultative du profil après Firebase Authentication.
// Les pages HTML existantes créent déjà directement le document Firestore.
app.post("/api/users/profile", async (req,res)=>{
  try {
    const bearer=(req.headers.authorization||"").replace(/^Bearer\s+/i,"");
    if(!bearer) return res.status(401).json({success:false,message:"Jeton Firebase manquant."});
    const decoded=await getAuth().verifyIdToken(bearer);
    const uid=decoded.uid;
    const body=req.body||{};
    const firstName=String(body.firstName||"").trim().slice(0,60);
    const lastName=String(body.lastName||"").trim().slice(0,60);
    if(!firstName||!lastName) return res.status(400).json({success:false,message:"Prénom et nom obligatoires."});
    const db=getFirestore();
    const ref=db.collection("users").doc(uid);
    const old=await ref.get();
    const now=new Date();
    const profile={
      uid, firstName,lastName,name:`${firstName} ${lastName}`,
      username:String(body.username||`${firstName}_${lastName}`).slice(0,50),
      email:decoded.email||String(body.email||""),
      phone:String(body.phone||"").slice(0,25),
      country:String(body.country||"RDC").slice(0,60),
      city:String(body.city||"").slice(0,80),
      photoURL:old.exists?(old.data().photoURL||""):"",
      bio:old.exists?(old.data().bio||"Salut ! Je suis sur GENESIX 💬"):"Salut ! Je suis sur GENESIX 💬",
      points:old.exists?(old.data().points??100):100,
      balance:old.exists?(old.data().balance??0):0,
      commissions:old.exists?(old.data().commissions??0):0,
      gains:old.exists?(old.data().gains??0):0,
      active:true, updatedAt:now, createdAt:old.exists()?(old.data().createdAt||now):now
    };
    await ref.set(profile,{merge:true});
    res.json({success:true,message:"Profil GENESIX synchronisé.",uid});
  } catch(err) { console.error("profile API",err); res.status(500).json({success:false,message:"Échec de synchronisation du profil."}); }
});

app.post("/api/admin/login",loginLimiter,(req,res)=>{
  try {
    if(!verifyAdminCode(req.body?.code)) return res.status(401).json({success:false,message:"Code administrateur incorrect."});
    return res.json({success:true,token:createAdminToken(),expiresIn:7200});
  } catch(err) { console.error("admin login",err); return res.status(503).json({success:false,message:"Configuration admin manquante."}); }
});
app.get("/api/admin/stats",requireAdmin,async(req,res)=>{
  try {
    const snap=await getFirestore().collection("users").get();
    let online=0,active=0;
    snap.forEach(d=>{const u=d.data();if(u.online===true)online++;if(u.active!==false)active++;});
    res.json({success:true,totalUsers:snap.size,activeUsers:active,onlineUsers:online});
  } catch(err){console.error(err);res.status(500).json({success:false,message:"Erreur statistiques."});}
});
app.get("/api/admin/users",requireAdmin,async(req,res)=>{
  try {
    const limit=Math.min(Math.max(Number(req.query.limit)||50,1),100);
    const snap=await getFirestore().collection("users").limit(limit).get();
    const users=snap.docs.map(d=>{const u=d.data();return {uid:d.id,firstName:u.firstName||"",lastName:u.lastName||"",name:u.name||"",username:u.username||"",email:u.email||"",phone:u.phone||"",city:u.city||"",country:u.country||"",active:u.active!==false,online:u.online===true,createdAt:u.createdAt||null};});
    res.json({success:true,users});
  } catch(err){console.error(err);res.status(500).json({success:false,message:"Impossible de charger les utilisateurs."});}
});
app.patch("/api/admin/users/:uid/status",requireAdmin,async(req,res)=>{
  try {
    if(typeof req.body?.active!=="boolean") return res.status(400).json({success:false,message:"active doit être true ou false."});
    const ref=getFirestore().collection("users").doc(req.params.uid);
    const snap=await ref.get();
    if(!snap.exists) return res.status(404).json({success:false,message:"Utilisateur introuvable."});
    await ref.update({active:req.body.active,updatedAt:new Date()});
    res.json({success:true,message:req.body.active?"Compte activé.":"Compte désactivé."});
  } catch(err){console.error(err);res.status(500).json({success:false,message:"Modification impossible."});}
});
app.use((req,res)=>res.status(404).json({success:false,message:"Route API introuvable."}));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({success:false,message:"Erreur interne API."});});
export default app;
