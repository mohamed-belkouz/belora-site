
"use client"; import Link from "next/link"; import type {Product} from "@/lib/types"; import {fmt} from "@/lib/types"; import {useCart} from "./CartContext"; import {Lotus} from "./Header";
const grads=["from-[#f3e2b8] to-[#e6c887]","from-[#f7e3d3] to-[#eec9a8]","from-[#f9e8e8] to-[#efc4c4]","from-[#efe6d0] to-[#dcc79a]","from-[#fdf3e0] to-[#f0d9a8]","from-[#f3e8d8] to-[#dfc49c]"];
export default function ProductCard({p,i=0}:{p:Product;i?:number}){ const {add}=useCart(); const out=p.stock<=0;
return <article className="bg-white rounded-2xl border border-[#e8dcc4] overflow-hidden shadow-sm hover:shadow-lg transition group">
<Link href={`/produit/${p.slug}`}><div className={`relative h-56 bg-gradient-to-br ${grads[i%grads.length]} grid place-items-center`}>
{p.image_url?<img src={p.image_url} alt={p.name} className="absolute inset-0 w-full h-full object-cover"/>:<Lotus className="w-24 h-24 opacity-70 group-hover:scale-110 transition"/>}
{p.badge&&<span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${out?"bg-[#3b2416] text-white":"bg-[#b8862b] text-white"}`}>{out?"Rupture de stock":p.badge}</span>}
</div></Link>
<div className="p-4"><p className="text-xs uppercase tracking-wider text-[#b8862b]">{p.category}</p>
<Link href={`/produit/${p.slug}`}><h3 className="font-serif text-lg text-[#3b2416] mt-1 leading-snug">{p.name}</h3></Link>
<p className="mt-2"><span className="font-bold text-[#3b2416]">{fmt(p.price)}</span>{p.compare_at_price&&<span className="ml-2 line-through text-[#a08b6d] text-sm">{fmt(p.compare_at_price)}</span>}</p>
<button disabled={out} onClick={()=>add(p)} className="mt-3 w-full py-2.5 rounded-full text-sm font-semibold bg-[#3b2416] text-[#f5e6c8] hover:bg-[#b8862b] disabled:opacity-40 disabled:cursor-not-allowed">{out?"Indisponible":"Ajouter au panier"}</button>
</div></article>; }
