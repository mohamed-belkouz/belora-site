
import {notFound} from "next/navigation"; import {getProduct,getProducts} from "@/lib/data"; import {fmt,productImage} from "@/lib/types"; import AddButton from "./AddButton"; import ProductCard from "@/components/ProductCard"; import {Lotus} from "@/components/Header";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; const p=await getProduct(slug); if(!p) notFound();
const others=(await getProducts()).filter(x=>x.slug!==slug).slice(0,4);
return <div className="max-w-7xl mx-auto px-4 py-10"><div className="grid md:grid-cols-2 gap-10">
<div className="relative h-[420px] rounded-3xl bg-gradient-to-br from-[#f7ead0] to-[#e6c887] grid place-items-center overflow-hidden">{productImage(p)?<img src={productImage(p)!} alt={p.name} className="absolute inset-0 w-full h-full object-cover"/>:<Lotus className="w-52 h-52 opacity-80"/>}{p.badge&&<span className="absolute top-4 left-4 bg-[#b8862b] text-white text-xs font-semibold px-3 py-1 rounded-full">{p.stock<=0?"Rupture de stock":p.badge}</span>}</div>
<div><p className="text-xs uppercase tracking-[.25em] text-[#b8862b]">{p.category}</p><h1 className="text-4xl font-serif mt-2">{p.name}</h1>
<p className="mt-4 text-2xl"><b>{fmt(p.price)}</b>{p.compare_at_price&&<span className="ml-3 line-through text-[#a08b6d] text-lg">{fmt(p.compare_at_price)}</span>}</p>
<p className="mt-5 text-[#5a3d24] leading-relaxed">{p.description}</p>
<p className="mt-4 text-sm">{p.stock>0?<span className="text-green-800">En stock ({p.stock} pièces)</span>:<span className="text-red-800">Rupture de stock</span>}</p>
<AddButton p={p}/>
<ul className="mt-8 space-y-2 text-sm text-[#5a3d24]"><li>✓ Paiement à la livraison partout au Maroc</li><li>✓ Livraison gratuite dès 3 articles ou 300 MAD</li><li>✓ Retours sous 14 jours</li></ul></div></div>
<h2 className="text-2xl font-serif mt-16 mb-6">Vous aimerez aussi</h2><div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">{others.map((x,i)=><ProductCard key={x.id} p={x} i={i}/>)}</div></div>; }
