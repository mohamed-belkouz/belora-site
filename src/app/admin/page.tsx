
"use client"; import {useEffect,useState} from "react"; import {getSupabase,supabaseConfigured} from "@/lib/supabase"; import {seedProducts} from "@/lib/seed"; import {fmt} from "@/lib/types";
export default function Admin(){ const sb=getSupabase(); const [user,setUser]=useState<any>(null); const [tab,setTab]=useState("produits");
const [products,setProducts]=useState<any[]>([]); const [gate,setGate]=useState<"loading"|"login"|"denied"|"admin">("loading"); const [orders,setOrders]=useState<any[]>([]); const [msg,setMsg]=useState(""); const [diag,setDiag]=useState(""); const [imageFile,setImageFile]=useState<File|null>(null); const [imagePreview,setImagePreview]=useState(""); const [uploading,setUploading]=useState(false);
async function load(){ if(!sb) return; const {data:p}=await sb.from("products").select("*").order("created_at"); if(p) setProducts(p);
const {data:o}=await sb.from("orders").select("*,order_items(*)").order("created_at",{ascending:false}); if(o) setOrders(o); }
async function checkAdmin(u:any){ if(!sb||!u){setGate("login");return;} setUser(u);
const {data:isAdm,error:rpcErr}=await sb.rpc("is_admin");
const {data:prof,error:profErr}=await sb.from("profiles").select("role,email").eq("id",u.id).maybeSingle();
setDiag(`uid=${u.id} rpc=${String(isAdm)}${rpcErr?` rpcErr=${rpcErr.code}:${rpcErr.message}`:""} profil=${prof?prof.role+"/"+(prof.email||""):"aucun"}${profErr?` profErr=${profErr.code}:${profErr.message}`:""}`);
if(isAdm===true||prof?.role==="admin"){setGate("admin"); load();} else {setGate("denied"); setProducts([]); setOrders([]);} }
useEffect(()=>{ if(!sb){setGate("login");return;} sb.auth.getUser().then(({data})=>checkAdmin(data.user)); },[]);
async function login(e:React.FormEvent<HTMLFormElement>){ e.preventDefault(); if(!sb) return; const fd=new FormData(e.currentTarget);
const {data,error}=await sb.auth.signInWithPassword({email:String(fd.get("email")),password:String(fd.get("password"))});
if(error) setMsg(error.message); else checkAdmin(data.user); }
function chooseImage(e:React.ChangeEvent<HTMLInputElement>){ const f=e.target.files?.[0]||null; setImageFile(f); setImagePreview(f?URL.createObjectURL(f):""); }
async function saveProduct(e:React.FormEvent<HTMLFormElement>){ e.preventDefault(); if(!sb||gate!=="admin"||uploading) return; const form=e.currentTarget; const fd=new FormData(form);
let imageUrl=String(fd.get("image")||"").trim()||null;
if(imageFile){ if(!imageFile.type.startsWith("image/")){setMsg("Choisis un fichier image (JPG, PNG, WebP…).");return;}
if(imageFile.size>5*1024*1024){setMsg("Image trop lourde : 5 Mo maximum.");return;}
setUploading(true); setMsg("Envoi de l'image…");
const ext=(imageFile.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg";
const slug=String(fd.get("slug")||"produit").toLowerCase().replace(/[^a-z0-9-]/g,"-");
const path=`${slug}-${Date.now()}.${ext}`;
const {error:upErr}=await sb.storage.from("product-images").upload(path,imageFile,{cacheControl:"31536000",upsert:false,contentType:imageFile.type});
if(upErr){setUploading(false);setMsg(`Image non envoyée : ${upErr.message}. Vérifie que le bucket product-images et ses policies SQL sont créés.`);return;}
imageUrl=sb.storage.from("product-images").getPublicUrl(path).data.publicUrl; }
const row={slug:String(fd.get("slug")),name:String(fd.get("name")),category:String(fd.get("category")),description:String(fd.get("description")),price:Number(fd.get("price")),compare_at_price:fd.get("cmp")?Number(fd.get("cmp")):null,stock:Number(fd.get("stock")),badge:String(fd.get("badge"))||null,image_url:imageUrl,featured:true};
const id=String(fd.get("id")||""); const {error}=id?await sb.from("products").update(row).eq("id",id):await sb.from("products").insert(row);
setUploading(false);
if(error){setMsg(error.message);return;}
setMsg(imageFile?"Produit enregistré avec son image.":"Produit enregistré."); form.reset(); setImageFile(null); setImagePreview(""); load(); }
function edit(p:any){ const f=document.getElementById("product-form") as HTMLFormElement|null; if(!f) return; const set=(n:string,v:any)=>{const el=f.elements.namedItem(n) as HTMLInputElement|null; if(el) el.value=v??"";}; set("id",p.id); set("name",p.name); set("slug",p.slug); set("category",p.category); set("price",p.price); set("cmp",p.compare_at_price); set("stock",p.stock); set("badge",p.badge); set("image",p.image_url); set("description",p.description); setImageFile(null); setImagePreview(p.image_url||""); f.scrollIntoView({behavior:"smooth"}); setMsg("Modifie les champs puis clique Enregistrer."); }
async function del(id:string){ if(!sb||gate!=="admin"||!confirm("Supprimer ce produit ?")) return; await sb.from("products").delete().eq("id",id); load(); }
async function setStatus(id:string,status:string){ if(!sb||gate!=="admin") return; await sb.from("orders").update({status}).eq("id",id); load(); }
if(!supabaseConfigured) return <div className="max-w-3xl mx-auto px-4 py-16"><h1 className="text-3xl font-serif">Admin BELORA — mode démo</h1>
<p className="mt-4 bg-amber-100 border border-amber-300 rounded-xl p-4 text-sm">Supabase n'est pas encore configuré : la boutique tourne avec les produits de démonstration. Crée ton projet Supabase, lance <b>supabase/schema.sql</b> puis <b>supabase/seed.sql</b>, mets les clés dans <b>.env.local</b> (voir README) et cette page deviendra le vrai panneau d'administration : connexion, produits, commandes.</p>
<h2 className="font-serif text-xl mt-8">Produits de démonstration ({seedProducts.length})</h2><ul className="mt-3 space-y-1 text-sm">{seedProducts.map(p=><li key={p.id} className="bg-white border rounded-lg px-3 py-2 flex justify-between"><span>{p.name}</span><span>{fmt(p.price)} • stock {p.stock}</span></li>)}</ul></div>;
if(gate==="loading") return <div className="max-w-md mx-auto px-4 py-16 text-center"><h1 className="text-3xl font-serif">Admin BELORA</h1><p className="mt-4 text-[#7a6248]">Vérification de l'accès…</p></div>;
if(gate==="denied") return <div className="max-w-md mx-auto px-4 py-16 text-center"><h1 className="text-3xl font-serif">Accès réservé</h1><p className="mt-4 bg-red-50 border border-red-200 text-red-900 rounded-2xl p-4 text-sm">Ce compte ({user?.email}) n'est pas administrateur. Cette zone est réservée à l'équipe BELORA.</p>{diag&&<p className="mt-3 text-xs break-all bg-white border rounded-xl p-3">{diag}</p>}<div className="mt-6 flex justify-center gap-3"><a href="/compte" className="px-5 py-2.5 rounded-full bg-[#3b2416] text-[#f5e6c8] font-semibold">Mon compte</a><button onClick={async()=>{await sb?.auth.signOut();setUser(null);setGate("login");}} className="px-5 py-2.5 rounded-full bg-white border">Déconnexion</button></div></div>;
if(!user||gate!=="admin") return <div className="max-w-md mx-auto px-4 py-16"><h1 className="text-3xl font-serif text-center">Admin BELORA</h1>
<form onSubmit={login} className="bg-white border border-[#e8dcc4] rounded-3xl p-6 mt-6 space-y-4">
<input required type="email" name="email" placeholder="Email admin" className="w-full border rounded-xl px-4 py-3"/>
<input required type="password" name="password" placeholder="Mot de passe" className="w-full border rounded-xl px-4 py-3"/>
{msg&&<p className="text-red-800 text-sm">{msg}</p>}<button className="w-full bg-[#b8862b] text-white py-3.5 rounded-full font-bold">Se connecter</button>
<p className="text-xs text-[#7a6248]">Compte créé dans Supabase → Authentication → Users (voir README).</p></form></div>;
return <div className="max-w-7xl mx-auto px-4 py-10"><div className="flex flex-wrap justify-between items-center gap-3"><h1 className="text-3xl font-serif">Admin BELORA</h1>
<div className="flex gap-2">{["produits","commandes"].map(t=><button key={t} onClick={()=>setTab(t)} className={`px-4 py-2 rounded-full capitalize ${tab===t?"bg-[#3b2416] text-[#f5e6c8]":"bg-white border"}`}>{t} {t==="commandes"?`(${orders.length})`:`(${products.length})`}</button>)}
<button onClick={async()=>{await sb?.auth.signOut();setUser(null);setGate("login");setProducts([]);setOrders([]);}} className="px-4 py-2 rounded-full bg-white border">Déconnexion</button></div></div>
{msg&&<p className="mt-4 text-sm bg-[#f7ead0] rounded-xl p-3">{msg}</p>}
{tab==="produits"?<><form id="product-form" onSubmit={saveProduct} className="bg-white border border-[#e8dcc4] rounded-3xl p-6 mt-6 grid sm:grid-cols-3 gap-3">
<input type="hidden" name="id"/><input required name="name" placeholder="Nom du produit" className="border rounded-xl px-3 py-2.5"/>
<input required name="slug" placeholder="slug-url" className="border rounded-xl px-3 py-2.5"/><input required name="category" placeholder="Catégorie" className="border rounded-xl px-3 py-2.5"/>
<input required type="number" step="0.01" name="price" placeholder="Prix MAD" className="border rounded-xl px-3 py-2.5"/>
<input type="number" step="0.01" name="cmp" placeholder="Ancien prix (optionnel)" className="border rounded-xl px-3 py-2.5"/>
<input required type="number" name="stock" placeholder="Stock" className="border rounded-xl px-3 py-2.5"/>
<input name="badge" placeholder="Badge (Nouveau…)" className="border rounded-xl px-3 py-2.5"/>
<label className="border border-dashed border-[#b8862b] rounded-xl px-3 py-2.5 sm:col-span-2 flex items-center gap-3 cursor-pointer bg-[#fffaf0]"><span className="font-semibold text-[#8a6420]">📷 Choisir une image du produit</span><span className="text-xs text-[#7a6248]">{imageFile?imageFile.name:"JPG, PNG ou WebP — 5 Mo max"}</span><input type="file" accept="image/*" onChange={chooseImage} className="hidden"/></label>
{imagePreview&&<div className="sm:col-span-3 flex items-center gap-3"><img src={imagePreview} alt="Aperçu du produit" className="w-24 h-24 object-cover rounded-2xl border"/><p className="text-sm text-[#7a6248]">Aperçu — l'image sera envoyée dans Supabase Storage quand tu cliques Enregistrer.</p></div>}
<input name="image" placeholder="Ou URL image (optionnel)" className="border rounded-xl px-3 py-2.5 sm:col-span-3"/>
<textarea name="description" placeholder="Description" className="border rounded-xl px-3 py-2.5 sm:col-span-3"/>
<button disabled={uploading} className="bg-[#b8862b] disabled:opacity-60 text-white py-3 rounded-full font-bold sm:col-span-3">{uploading?"Envoi de l'image…":"Enregistrer le produit"}</button></form>
<div className="mt-6 space-y-2">{products.map(p=><div key={p.id} className="bg-white border rounded-xl px-4 py-3 flex flex-wrap justify-between gap-2 text-sm"><span><b>{p.name}</b> — {p.category}</span><span>{fmt(p.price)} • stock {p.stock}</span>
<button onClick={()=>edit(p)} className="text-[#b8862b] underline">Modifier</button><button onClick={()=>del(p.id)} className="text-red-800 underline">Supprimer</button></div>)}</div></>
:<div className="mt-6 space-y-3">{orders.length===0&&<p className="text-[#7a6248]">Aucune commande pour le moment.</p>}
{orders.map(o=><div key={o.id} className="bg-white border border-[#e8dcc4] rounded-2xl p-4 text-sm"><div className="flex flex-wrap justify-between gap-2"><b>{o.customer_name}</b><span>{o.phone} • {o.city}</span><b>{fmt(Number(o.total))}</b></div>
<p className="text-[#7a6248] mt-1">{o.address} — {new Date(o.created_at).toLocaleString("fr-FR")}</p>
<ul className="mt-2">{(o.order_items||[]).map((i:any)=><li key={i.id}>• {i.product_name} × {i.qty}</li>)}</ul>
<select value={o.status} onChange={e=>setStatus(o.id,e.target.value)} className="mt-3 border rounded-full px-3 py-1.5 bg-white">{["nouvelle","confirmée","expédiée","livrée","annulée"].map(s=><option key={s}>{s}</option>)}</select></div>)}</div>}
</div>; }
