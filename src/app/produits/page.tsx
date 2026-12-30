"use client"; import {useEffect,useState} from "react"; import {seedProducts,categories} from "@/lib/seed"; import {getSupabase} from "@/lib/supabase"; import ProductCard from "@/components/ProductCard"; import type {Product} from "@/lib/types"; import {useWishlist} from "@/components/WishlistContext"; import {useI18n} from "@/components/I18nContext";
export default function Produits(){ const [products,setProducts]=useState<Product[]>(seedProducts); const [cat,setCat]=useState("Tous"); const [q,setQ]=useState(""); const [favOnly,setFavOnly]=useState(false);
const {ids}=useWishlist(); const {t}=useI18n();
useEffect(()=>{const sp=new URLSearchParams(window.location.search); const c=sp.get("cat"); if(c&&categories.includes(c)) setCat(c); if(sp.get("fav")==="1") setFavOnly(true); const qq=sp.get("q"); if(qq) setQ(qq);},[]);
useEffect(()=>{(async()=>{const sb=getSupabase(); if(sb){const {data}=await sb.from("products").select("*"); if(data&&data.length) setProducts(data as Product[]);}})();},[]);
const list=products.filter(p=>(cat==="Tous"||p.category===cat)&&(!favOnly||ids.includes(p.id))&&p.name.toLowerCase().includes(q.toLowerCase()));
return <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10"><h1 className="text-4xl font-serif text-[#3b2416]">{favOnly?t.wishlist:t.shop+" BELORA"}</h1>
<div className="flex flex-wrap gap-2 mt-6">{categories.map(c=><button key={c} onClick={()=>{setCat(c);setFavOnly(false);}} className={`px-4 py-2 rounded-full text-sm border transition ${cat===c&&!favOnly?"bg-[#3b2416] text-[#f5e6c8]":"bg-white border-[#e8dcc4] hover:border-[#d4af37] hover:shadow-[0_6px_18px_-6px_rgba(212,175,55,.55)]"}`}>{c}</button>)}
<input value={q} onChange={e=>setQ(e.target.value)} placeholder={t.search} className="ml-auto border border-[#e8dcc4] rounded-full px-4 py-2 bg-white outline-none focus:border-[#b8862b]"/></div>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">{list.map((p,i)=><ProductCard key={p.id} p={p} i={i}/>)}</div>
{list.length===0&&<p className="text-center py-16 text-[#7a6248]">{t.noResult}</p>}</div>; }
