"use client";
import Link from "next/link"; import type {Product} from "@/lib/types"; import {fmt,productImage} from "@/lib/types";
import {useCart} from "./CartContext"; import {Lotus} from "./Header"; import {useWishlist} from "./WishlistContext"; import {useI18n} from "./I18nContext";
const grads=["from-[#f3e2b8] to-[#e6c887]","from-[#f7e3d3] to-[#eec9a8]","from-[#f9e8e8] to-[#efc4c4]","from-[#efe6d0] to-[#dcc79a]","from-[#fdf3e0] to-[#f0d9a8]","from-[#f3e8d8] to-[#dfc49c]"];
export default function ProductCard({p,i=0}:{p:Product;i?:number}){
 const {add}=useCart(); const {toggle,has}=useWishlist(); const {t}=useI18n(); const out=p.stock<=0; const fav=has(p.id);
 return <article className="belora-card bg-white rounded-3xl border border-[#e8dcc4] overflow-hidden shadow-sm group" onMouseMove={(e)=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--gx",`${(e.clientX-r.left)/r.width*100}%`);e.currentTarget.style.setProperty("--gy",`${(e.clientY-r.top)/r.height*100}%`);}}><div className="belora-card-light"/>
  <div className={`relative h-56 bg-gradient-to-br ${grads[i%grads.length]} grid place-items-center overflow-hidden`}>
   <Link href={`/produit/${p.slug}`} className="absolute inset-0 grid place-items-center" aria-label={p.name}>
     {productImage(p)?<img src={productImage(p)!} alt={p.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"/>:<Lotus className="w-24 h-24 opacity-70 group-hover:scale-110 transition duration-500"/>}
   </Link>
   {(p.badge||out)&&<span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${out?"bg-[#3b2416] text-white":"bg-[#b8862b] text-white"}`}>{out?t.outBadge:p.badge}</span>}
   <button onClick={()=>toggle(p.id)} aria-label={t.wishlist} aria-pressed={fav} className={`absolute top-3 right-3 w-9 h-9 rounded-full grid place-items-center shadow-sm transition ${fav?"bg-[#b8862b] text-white":"bg-white/90 text-[#7a5a1e] hover:bg-white"}`}>
     <svg viewBox="0 0 24 24" fill={fav?"currentColor":"none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.8 5c1.7 0 3.3 1 4.2 2.4C12.9 6 14.5 5 16.2 5c2.4 0 4.3 2 4.3 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/></svg>
   </button>
  </div>
  <div className="p-4">
   <p className="text-xs uppercase tracking-wider text-[#b8862b]">{p.category}</p>
   <Link href={`/produit/${p.slug}`}><h3 className="font-serif text-lg text-[#3b2416] mt-1 leading-snug">{p.name}</h3></Link>
   <p className="mt-2"><span className="font-bold text-[#3b2416]">{fmt(p.price)}</span>{p.compare_at_price&&<span className="ml-2 line-through text-[#a08b6d] text-sm">{fmt(p.compare_at_price)}</span>}</p>
   <button disabled={out} onClick={()=>add(p)} className="mt-3 w-full py-2.5 rounded-full text-sm font-semibold bg-[#3b2416] text-[#f5e6c8] hover:bg-[#b8862b] transition disabled:opacity-40 disabled:cursor-not-allowed">{out?t.out:t.add}</button>
  </div>
 </article>;
}
