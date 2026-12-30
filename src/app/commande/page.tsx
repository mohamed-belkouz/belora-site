
"use client"; import {useState} from "react"; import {useRouter} from "next/navigation"; import {useCart} from "@/components/CartContext"; import {fmt} from "@/lib/types"; import {getSupabase} from "@/lib/supabase"; import {MOROCCO_REGIONS} from "@/lib/morocco";
export default function Commande(){ const {items,total,count,clear}=useCart(); const r=useRouter(); const [busy,setBusy]=useState(false); const [err,setErr]=useState(""); const [region,setRegion]=useState(""); const [city,setCity]=useState("");
const ship=count>=3||total>=300?0:35;
async function submit(e:React.FormEvent<HTMLFormElement>){ e.preventDefault(); setBusy(true); setErr(""); const fd=new FormData(e.currentTarget);
const payload={customer_name:fd.get("name"),phone:fd.get("phone"),city:`${fd.get("city")==="Autre"?(fd.get("cityOther")||"Autre"):fd.get("city")}, ${fd.get("region")}`,address:fd.get("address"),notes:fd.get("notes"),items:items.map(i=>({product_id:i.product.id,name:i.product.name,price:i.product.price,qty:i.qty})),subtotal:total,shipping:ship,total:total+ship};
try{ const sb=getSupabase(); const {data:sess}=sb?await sb.auth.getSession():{data:{session:null}}; const res=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json",...(sess.session?{Authorization:`Bearer ${sess.session.access_token}`}:{})},body:JSON.stringify(payload)}); const j=await res.json(); if(!res.ok) throw new Error(j.error||"Erreur"); clear(); r.push(`/confirmation?order=${j.order_id}&demo=${j.demo?1:0}`);}catch(x:any){ setErr(x.message); setBusy(false);} }
if(items.length===0) return <div className="max-w-3xl mx-auto px-4 py-20 text-center"><h1 className="text-3xl font-serif">Panier vide</h1></div>;
return <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-5 gap-8"><form onSubmit={submit} className="md:col-span-3 bg-white border border-[#e8dcc4] rounded-3xl p-6 space-y-4">
<h1 className="text-3xl font-serif">Commande — paiement à la livraison</h1>
<input required name="name" placeholder="Nom complet" className="w-full border rounded-xl px-4 py-3"/>
<input required name="phone" placeholder="Téléphone (06…)" pattern="[0-9+ ]{9,}" className="w-full border rounded-xl px-4 py-3"/>
<select required name="region" value={region} onChange={e=>{setRegion(e.target.value);setCity("");}} className="w-full border rounded-xl px-4 py-3 bg-white"><option value="" disabled>Choisissez votre région</option>{Object.keys(MOROCCO_REGIONS).map(r=><option key={r} value={r}>{r}</option>)}</select>
<select required name="city" value={city} onChange={e=>setCity(e.target.value)} disabled={!region} className="w-full border rounded-xl px-4 py-3 bg-white disabled:opacity-50"><option value="" disabled>{region?"Choisissez votre ville":"Choisissez d'abord la région"}</option>{(MOROCCO_REGIONS[region]||[]).map(c=><option key={c} value={c}>{c}</option>)}<option value="Autre">Autre ville…</option></select>
{city==="Autre"&&<input required name="cityOther" placeholder="Nom de votre ville" className="w-full border rounded-xl px-4 py-3"/>}
<textarea required name="address" placeholder="Adresse complète" className="w-full border rounded-xl px-4 py-3"/>
<textarea name="notes" placeholder="Note (optionnel)" className="w-full border rounded-xl px-4 py-3"/>
{err&&<p className="text-red-800 text-sm">{err}</p>}
<button disabled={busy} className="w-full bg-[#b8862b] text-white py-4 rounded-full font-bold hover:bg-[#9a6f1f] disabled:opacity-50">{busy?"Envoi…":`Confirmer — ${fmt(total+ship)} à la livraison`}</button></form>
<aside className="md:col-span-2 bg-[#f7ead0]/70 rounded-3xl p-6 h-fit"><h2 className="font-serif text-xl mb-4">Résumé</h2>
{items.map(i=><p key={i.product.id} className="flex justify-between text-sm py-1"><span>{i.product.name} × {i.qty}</span><span>{fmt(i.product.price*i.qty)}</span></p>)}
<p className="flex justify-between text-sm py-1 border-t mt-3 pt-3"><span>Livraison</span><span>{ship===0?"Gratuite":fmt(ship)}</span></p>
<p className="flex justify-between font-bold text-lg"><span>Total</span><span>{fmt(total+ship)}</span></p></aside></div>; }
