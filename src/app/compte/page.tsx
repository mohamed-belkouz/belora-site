"use client"; import {useEffect,useState} from "react"; import Link from "next/link"; import {getSupabase,supabaseConfigured} from "@/lib/supabase"; import {useAuth,displayName} from "@/components/AuthContext"; import {fmt} from "@/lib/types";
const GoogleIcon=()=>(<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg>);
export default function Compte(){ const {user,loading,signOut}=useAuth(); const sb=getSupabase();
const [mode,setMode]=useState<"login"|"signup">("login"); const [msg,setMsg]=useState(""); const [busy,setBusy]=useState(false); const [orders,setOrders]=useState<any[]>([]);
useEffect(()=>{ if(!sb||!user) return; sb.from("orders").select("*,order_items(*)").order("created_at",{ascending:false}).then(({data})=>{ if(data) setOrders(data); }); },[user]);
async function google(){ if(!sb) return; setBusy(true); setMsg("");
const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:`${window.location.origin}/compte`}});
if(error){ setMsg(error.message); setBusy(false); } }
async function submit(e:React.FormEvent<HTMLFormElement>){ e.preventDefault(); if(!sb) return; setBusy(true); setMsg("");
const fd=new FormData(e.currentTarget); const email=String(fd.get("email")); const password=String(fd.get("password"));
if(mode==="signup"){ const {data,error}=await sb.auth.signUp({email,password,options:{data:{full_name:String(fd.get("name")||"")},emailRedirectTo:`${window.location.origin}/compte`}});
setMsg(error?error.message:(data.session?"Compte créé, bienvenue chez BELORA !":"Compte créé. Vérifie ton email pour confirmer ton inscription, puis connecte-toi.")); }
else{ const {error}=await sb.auth.signInWithPassword({email,password}); if(error) setMsg(error.message); }
setBusy(false); }
if(!supabaseConfigured) return <div className="max-w-2xl mx-auto px-4 py-16"><h1 className="text-3xl font-serif">Mon compte BELORA — mode démo</h1>
<p className="mt-4 bg-amber-100 border border-amber-300 rounded-xl p-4 text-sm">Supabase n'est pas encore configuré, donc la connexion Google et par email ne peuvent pas encore fonctionner : il n'y a pas encore de vraie base d'utilisateurs. Crée ton projet Supabase, lance <b>supabase/schema.sql</b>, active le fournisseur <b>Google</b> dans Authentication (étapes détaillées dans le README), mets les clés dans <b>.env.local</b> — et cette page deviendra le vrai espace client : « Continuer avec Google », inscription par email, historique des commandes.</p>
<Link href="/produits" className="inline-block mt-6 bg-[#b8862b] text-white px-6 py-3 rounded-full">Continuer mes achats</Link></div>;
if(loading) return <div className="max-w-md mx-auto px-4 py-20 text-center text-[#7a6248]">Chargement de ton compte…</div>;
if(user) return <div className="max-w-3xl mx-auto px-4 py-12"><div className="flex flex-wrap justify-between items-center gap-3">
<div><h1 className="text-3xl font-serif">Bonjour {displayName(user)}</h1><p className="text-sm text-[#7a6248] mt-1">{user.email} • connecté via {user.app_metadata?.provider==="google"?"Google":"email"}</p></div>
<button onClick={signOut} className="px-5 py-2.5 rounded-full bg-white border border-[#e8dcc4] hover:border-[#b8862b]">Se déconnecter</button></div>
<h2 className="font-serif text-2xl mt-10">Mes commandes</h2>
{orders.length===0?<p className="mt-3 text-[#7a6248] text-sm">Aucune commande liée à ton compte pour le moment. <Link href="/produits" className="underline text-[#b8862b]">Découvrir la boutique</Link></p>
:<div className="mt-4 space-y-3">{orders.map(o=><div key={o.id} className="bg-white border border-[#e8dcc4] rounded-2xl p-4 text-sm">
<div className="flex flex-wrap justify-between gap-2"><span>{new Date(o.created_at).toLocaleDateString("fr-FR")} • {o.city}</span><span className="capitalize bg-[#f7ead0] px-3 py-1 rounded-full">{o.status}</span><b>{fmt(Number(o.total))}</b></div>
<ul className="mt-2 text-[#5a3d24]">{(o.order_items||[]).map((i:any)=><li key={i.id}>• {i.product_name} × {i.qty}</li>)}</ul></div>)}</div>}</div>;
return <div className="max-w-md mx-auto px-4 py-14"><h1 className="text-3xl font-serif text-center">{mode==="login"?"Bon retour chez BELORA":"Créer mon compte BELORA"}</h1>
<div className="bg-white border border-[#e8dcc4] rounded-3xl p-6 mt-6 space-y-4">
<button onClick={google} disabled={busy} className="w-full flex items-center justify-center gap-3 border border-[#e8dcc4] rounded-full py-3.5 font-medium hover:border-[#b8862b] hover:bg-[#fffaf2] disabled:opacity-50"><GoogleIcon/> Continuer avec Google</button>
<div className="flex items-center gap-3 text-xs text-[#7a6248]"><span className="flex-1 border-t border-[#e8dcc4]"/>ou avec ton email<span className="flex-1 border-t border-[#e8dcc4]"/></div>
<form onSubmit={submit} className="space-y-3">
{mode==="signup"&&<input required name="name" placeholder="Nom complet" className="w-full border rounded-xl px-4 py-3"/>}
<input required type="email" name="email" placeholder="Email" className="w-full border rounded-xl px-4 py-3"/>
<input required type="password" name="password" minLength={6} placeholder="Mot de passe (6 caractères min.)" className="w-full border rounded-xl px-4 py-3"/>
{msg&&<p className="text-sm bg-[#f7ead0] rounded-xl p-3">{msg}</p>}
<button disabled={busy} className="w-full bg-[#b8862b] text-white py-3.5 rounded-full font-bold hover:bg-[#9a6f1f] disabled:opacity-50">{busy?"Un instant…":mode==="login"?"Se connecter":"S'inscrire"}</button></form>
<p className="text-center text-sm text-[#7a6248]">{mode==="login"?"Pas encore de compte ? ":"Déjà un compte ? "}
<button onClick={()=>{setMode(mode==="login"?"signup":"login");setMsg("");}} className="underline text-[#b8862b] font-medium">{mode==="login"?"S'inscrire":"Se connecter"}</button></p>
</div></div>; }
