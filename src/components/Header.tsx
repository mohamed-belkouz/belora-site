"use client";
import Link from "next/link"; import {useEffect,useState} from "react";
import {useCart} from "./CartContext"; import {useAuth,displayName} from "./AuthContext";
import {useI18n,Lang} from "./I18nContext"; import {useWishlist} from "./WishlistContext";
import {seedProducts} from "@/lib/seed"; import {getSupabase} from "@/lib/supabase";
import type {Product} from "@/lib/types"; import {fmt} from "@/lib/types";
export const Lotus=({className="w-9 h-9"}:{className?:string})=>(<svg viewBox="0 0 100 100" className={className} fill="none" stroke="#b8862b" strokeWidth="4" aria-hidden="true"><path d="M50 15 C60 32 60 48 50 62 C40 48 40 32 50 15Z" fill="#d4af37" fillOpacity=".35"/><path d="M18 38 C34 42 44 52 48 66 C32 64 20 54 18 38Z" fill="#d4af37" fillOpacity=".2"/><path d="M82 38 C66 42 56 52 52 66 C68 64 80 54 82 38Z" fill="#d4af37" fillOpacity=".2"/><path d="M22 74 C38 84 62 84 78 74"/></svg>);
const Icon=({d,className="w-5 h-5"}:{d:string;className?:string})=>(<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={d}/></svg>);
const paths={search:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm10 17-4.3-4.3",heart:"M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.8 5c1.7 0 3.3 1 4.2 2.4C12.9 6 14.5 5 16.2 5c2.4 0 4.3 2 4.3 4.6 0 3.7-3.5 6.9-8.5 10.9Z",user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5",bag:"M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Zm3 0V6a4 4 0 0 1 8 0v2",menu:"M4 7h16M4 12h16M4 17h16",x:"M6 6l12 12M18 6L6 18"};
export default function Header(){
 const {count}=useCart(); const {user}=useAuth(); const {lang,setLang,t}=useI18n(); const {ids}=useWishlist();
 const [open,setOpen]=useState(false); const [menu,setMenu]=useState(false);
 const [q,setQ]=useState(""); const [products,setProducts]=useState<Product[]>(seedProducts);
 useEffect(()=>{if(!open) return; (async()=>{const sb=getSupabase(); if(sb){const {data}=await sb.from("products").select("*"); if(data&&data.length) setProducts(data as Product[]);}})();},[open]);
 useEffect(()=>{const h=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);setMenu(false);}}; window.addEventListener("keydown",h); return ()=>window.removeEventListener("keydown",h);},[]);
 const results=products.filter(p=>(p.name+" "+p.category).toLowerCase().includes(q.trim().toLowerCase())).slice(0,6);
 const nav:[string,string][]=[["/",t.home],["/produits",t.shop],["/#collections",t.collections],["/#standards",t.about]];
 const langs:Lang[]=["en","fr","ar"];
 const pill=(<div className="flex items-center rounded-full border border-[#e3d2ae] bg-white/70 p-1 w-max" dir="ltr" role="group" aria-label="Language">{langs.map(l=><button key={l} onClick={()=>setLang(l)} className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase transition ${lang===l?"bg-[#3b2416] text-[#f5e6c8]":"text-[#7a5a1e] hover:bg-[#f3e2c7]"}`}>{l}</button>)}</div>);
 return (<>
 <div className="bg-[#f3e2c7] text-[#6b4a1f] overflow-hidden py-2 text-[11px] sm:text-xs tracking-[.18em] font-medium" dir="ltr"><div className="belora-marquee flex whitespace-nowrap w-max">{[0,1].map(k=><span key={k} className="flex">{Array.from({length:4}).map((_,i)=><span key={i} className="mx-8 flex items-center gap-8"><span>{t.announce}</span><span className="text-[#b8862b]">✦</span></span>)}</span>)}</div></div>
 <header className="sticky top-0 z-40 bg-[#fffaf2]/95 backdrop-blur border-b border-[#ead9bd]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
   <button className="lg:hidden p-2 text-[#3b2416]" onClick={()=>setMenu(!menu)} aria-label="Menu"><Icon d={menu?paths.x:paths.menu}/></button>
   <Link href="/" className="flex flex-col leading-none shrink-0" aria-label="BELORA">
     <span className="flex items-center gap-2"><Lotus className="w-8 h-8"/><span className="text-[24px] sm:text-3xl font-serif tracking-[.3em] text-[#3b2416]">BELORA</span></span>
     <span className="mt-1 ml-10 text-[9px] tracking-[.42em] text-[#a07c3f]">{t.tagline}</span>
   </Link>
   <nav className="hidden lg:flex gap-9 text-[15px] text-[#5a3d24]">{nav.map(([href,label])=><Link key={href} href={href} className="hover:text-[#b8862b] transition">{label}</Link>)}</nav>
   <div className="flex items-center gap-0.5 sm:gap-1.5">
     <a href="https://wa.me/212766981972" target="_blank" rel="noreferrer" dir="ltr" className="hidden xl:inline-flex items-center gap-1.5 mr-1 rounded-full border border-[#d4af37]/60 bg-white/70 px-3.5 py-1.5 text-[13px] font-bold tracking-wide text-[#7a5a1e] hover:bg-[#b8862b] hover:text-white transition">☎ 0766981972</a><div className="hidden md:block mr-1">{pill}</div>
     <button onClick={()=>setOpen(true)} className="p-2.5 rounded-full text-[#3b2416] hover:bg-[#f3e2c7] transition" aria-label={t.search}><Icon d={paths.search}/></button>
     <Link href="/produits?fav=1" className="relative p-2.5 rounded-full text-[#3b2416] hover:bg-[#f3e2c7] transition" aria-label={t.wishlist}><Icon d={paths.heart}/>{ids.length>0&&<span className="absolute top-0 right-0 bg-[#b8862b] text-white text-[10px] w-5 h-5 rounded-full grid place-items-center">{ids.length}</span>}</Link>
     <Link href="/compte" className="relative p-2.5 rounded-full text-[#3b2416] hover:bg-[#f3e2c7] transition" aria-label={user?displayName(user):t.account} title={user?displayName(user):t.account}><Icon d={paths.user}/>{user&&<span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#b8862b]"/>}</Link>
     <Link href="/panier" className="relative p-2.5 rounded-full text-[#3b2416] hover:bg-[#f3e2c7] transition" aria-label={t.cart}><Icon d={paths.bag}/>{count>0&&<span className="absolute top-0 right-0 bg-[#3b2416] text-[#f5e6c8] text-[10px] w-5 h-5 rounded-full grid place-items-center">{count}</span>}</Link>
   </div>
  </div>
  {menu&&<nav className="lg:hidden border-t border-[#ead9bd] bg-[#fffaf2] px-6 py-4 flex flex-col gap-3 text-[#5a3d24]">{nav.map(([href,label])=><Link key={href} href={href} onClick={()=>setMenu(false)}>{label}</Link>)}<a href="https://wa.me/212766981972" target="_blank" rel="noreferrer" dir="ltr" className="font-bold text-[#7a5a1e]">☎ 0766981972</a><div className="mt-2">{pill}</div></nav>}
 </header>
 {open&&<div className="fixed inset-0 z-50 bg-[#2a180c]/50 backdrop-blur-sm p-4" onClick={()=>setOpen(false)}>
   <div className="max-w-2xl mx-auto mt-14 bg-[#fffaf2] rounded-3xl shadow-2xl p-6" onClick={e=>e.stopPropagation()}>
     <div className="flex items-center justify-between gap-4"><h2 className="font-serif text-2xl text-[#3b2416]">{t.searchTitle}</h2><button onClick={()=>setOpen(false)} className="p-2 rounded-full hover:bg-[#f3e2c7]" aria-label="Fermer"><Icon d={paths.x}/></button></div>
     <div className="mt-4 flex items-center gap-3 rounded-full border border-[#e3d2ae] bg-white px-5 py-3"><Icon d={paths.search} className="w-5 h-5 text-[#b8862b]"/><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder={t.search} className="w-full bg-transparent outline-none text-[#3b2416] placeholder:text-[#a08b6d]"/></div>
     <div className="mt-3 divide-y divide-[#f0e2c8]">
       {results.map(p=><Link key={p.id} href={`/produit/${p.slug}`} onClick={()=>setOpen(false)} className="flex items-center justify-between gap-4 py-3 px-2 rounded-xl hover:bg-white/80"><span><span className="block font-serif text-[#3b2416]">{p.name}</span><span className="text-xs uppercase tracking-wider text-[#b8862b]">{p.category}</span></span><span className="font-semibold text-[#3b2416] whitespace-nowrap">{fmt(p.price)}</span></Link>)}
       {results.length===0&&<p className="py-8 text-center text-[#7a6248]">{t.noResult}</p>}
     </div>
   </div>
 </div>}
 </>);
}
