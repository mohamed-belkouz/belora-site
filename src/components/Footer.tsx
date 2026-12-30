"use client";
import Link from "next/link"; import {useState} from "react";
import {Lotus} from "./Header"; import {useI18n} from "./I18nContext"; import {getSupabase} from "@/lib/supabase";

// Coordonnées BELORA (modifiables ici)
export const BELORA_PHONE_DISPLAY="+212 6 66 98 19 72";
export const BELORA_WHATSAPP="https://wa.me/212666981972";
export const BELORA_CITY="Nador – Maroc";

const socials=[
 {label:"Instagram",href:"https://instagram.com",path:"M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5ZM17.2 6.8h.01"},
 {label:"Facebook",href:"https://facebook.com",path:"M14 8h2.5V4.5H14A4.5 4.5 0 0 0 9.5 9v2H7v3.5h2.5V21H13v-6.5h2.6l.5-3.5H13V9c0-.6.4-1 1-1Z"},
 {label:"TikTok",href:"https://tiktok.com",path:"M15 4v10.5a3.8 3.8 0 1 1-3.2-3.7M15 4c.4 2.6 2.2 4.4 5 4.8"},
 {label:"WhatsApp",href:BELORA_WHATSAPP,path:"M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm-3.4 5.2c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.5l.8 2c.1.2 0 .4-.1.6l-.6.7c.7 1.4 1.9 2.6 3.3 3.3l.7-.6c.2-.1.4-.2.6-.1l2 .8c.5.2.5.4.5.6v.6c0 .3 0 .6-.5.8-2.9 1.2-8.6-3.4-9.3-7.9-.1-.9.2-1.6.6-2.3Z"}];

export default function Footer(){
 const {t}=useI18n(); const [email,setEmail]=useState(""); const [done,setDone]=useState(false);
 async function subscribe(e:React.FormEvent){
  e.preventDefault(); if(!email.trim()) return;
  const sb=getSupabase();
  if(sb){ const {error}=await sb.from("newsletter").insert({email:email.trim()}); if(error){ try{const s=JSON.parse(localStorage.getItem("belora-newsletter")||"[]"); s.push(email.trim()); localStorage.setItem("belora-newsletter",JSON.stringify(s));}catch{} } }
  else { try{const s=JSON.parse(localStorage.getItem("belora-newsletter")||"[]"); s.push(email.trim()); localStorage.setItem("belora-newsletter",JSON.stringify(s));}catch{} }
  setDone(true); setEmail("");
 }
 const col="text-sm space-y-3"; const head="text-xs font-semibold tracking-[.25em] text-[#d4af37] mb-4";
 const link="block text-[#e9dcc3]/85 hover:text-[#d4af37] transition";
 return <footer className="bg-[#2a180c] text-[#e9dcc3] mt-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr_1.3fr]">
   <div>
    <Link href="/" className="inline-flex flex-col leading-none">
      <span className="flex items-center gap-2"><Lotus className="w-9 h-9"/><span className="text-3xl font-serif tracking-[.3em]">BELORA</span></span>
      <span className="mt-1.5 ml-11 text-[9px] tracking-[.42em] text-[#c9a35c]">{t.tagline}</span>
    </Link>
    <p className="mt-5 text-sm leading-relaxed text-[#e9dcc3]/80 max-w-xs">{t.footerDesc}</p>
    <div className="mt-6 flex gap-3">
      {socials.map(s=><a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="w-10 h-10 rounded-full border border-[#d4af37]/40 grid place-items-center text-[#e9dcc3] hover:bg-[#b8862b] hover:text-white transition"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d={s.path}/></svg></a>)}
    </div>
    <div className="mt-6 flex flex-wrap gap-2">
      <a href={BELORA_WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 px-4 py-2 text-sm hover:bg-[#b8862b] hover:text-white transition" dir="ltr">☎ {BELORA_PHONE_DISPLAY}</a>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 px-4 py-2 text-sm">⌖ {BELORA_CITY}</span>
    </div>
   </div>
   <nav className={col}><p className={head}>{t.boutique}</p>
     <Link className={link} href="/produits">{t.allProducts}</Link>
     <Link className={link} href="/produits?cat=Soins%20visage">{t.face}</Link>
     <Link className={link} href="/produits?cat=Corps">{t.body}</Link>
     <Link className={link} href="/produits?cat=Cheveux">{t.hair}</Link>
     <Link className={link} href="/produits?cat=Maquillage">{t.makeup}</Link>
     <Link className={link} href="/produits?fav=1">{t.wishlist}</Link>
   </nav>
   <nav className={col}><p className={head}>{t.help}</p>
     <Link className={link} href="/aide#contact">{t.contact}</Link>
     <Link className={link} href="/aide#livraison">{t.shipping}</Link>
     <Link className={link} href="/aide#guide">{t.guide}</Link>
     <Link className={link} href="/aide#faq">{t.faq}</Link>
     <Link className={link} href="/aide#suivi">{t.track}</Link>
     <Link className={link} href="/compte">{t.account}</Link>
   </nav>
   <div>
     <p className={head}>{t.newsletter}</p>
     <p className="text-sm text-[#e9dcc3]/80 leading-relaxed">{t.newsletterP}</p>
     {done?<p className="mt-5 rounded-full border border-[#d4af37]/50 bg-[#b8862b]/15 px-5 py-3 text-sm text-[#f5e6c8]">{t.subscribed}</p>:
     <form onSubmit={subscribe} className="mt-5 flex rounded-full bg-white/10 border border-[#d4af37]/40 p-1.5 focus-within:border-[#d4af37]">
       <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder={t.emailPh} className="w-full bg-transparent px-4 text-sm outline-none placeholder:text-[#e9dcc3]/50"/>
       <button className="shrink-0 bg-[#b8862b] hover:bg-[#9a6f1f] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">{t.subscribe}</button>
     </form>}
   </div>
  </div>
  <div className="border-t border-white/10">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#e9dcc3]/60">
     <p>© {new Date().getFullYear()} BELORA — par BELKOUZ Mohamed. {t.rights}</p>
     <div className="flex gap-6">
       <Link href="/aide#confidentialite" className="hover:text-[#d4af37]">{t.privacy}</Link>
       <Link href="/aide#conditions" className="hover:text-[#d4af37]">{t.terms}</Link>
       <Link href="/admin" className="hover:text-[#d4af37]">{t.admin}</Link>
     </div>
   </div>
  </div>
 </footer>;
}
