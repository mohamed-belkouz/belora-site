
"use client"; import Link from "next/link"; import {useCart} from "@/components/CartContext"; import {fmt} from "@/lib/types";
export default function Panier(){ const {items,setQty,remove,total,count}=useCart(); const ship=count>=3||total>=300||total===0?0:35;
if(items.length===0) return <div className="max-w-3xl mx-auto px-4 py-20 text-center"><h1 className="text-3xl font-serif">Votre panier est vide</h1><Link href="/produits" className="inline-block mt-6 bg-[#b8862b] text-white px-7 py-3 rounded-full font-semibold">Découvrir la boutique</Link></div>;
return <div className="max-w-5xl mx-auto px-4 py-10"><h1 className="text-4xl font-serif">Panier</h1>
<div className="mt-8 space-y-4">{items.map(({product:p,qty})=><div key={p.id} className="bg-white border border-[#e8dcc4] rounded-2xl p-4 flex flex-wrap items-center gap-4 justify-between">
<div><p className="font-serif text-lg">{p.name}</p><p className="text-sm text-[#7a6248]">{fmt(p.price)} / pièce</p></div>
<div className="flex items-center gap-3"><button onClick={()=>setQty(p.id,qty-1)} className="w-9 h-9 rounded-full border">−</button><span className="w-6 text-center">{qty}</span><button onClick={()=>setQty(p.id,qty+1)} className="w-9 h-9 rounded-full border">+</button></div>
<p className="font-bold">{fmt(p.price*qty)}</p><button onClick={()=>remove(p.id)} className="text-red-800 text-sm underline">Retirer</button></div>)}</div>
<div className="bg-white border border-[#e8dcc4] rounded-2xl p-6 mt-8 space-y-2"><p className="flex justify-between"><span>Sous-total</span><span>{fmt(total)}</span></p>
<p className="flex justify-between"><span>Livraison</span><span>{ship===0?"Gratuite":fmt(ship)}</span></p>
<p className="flex justify-between text-xl font-bold border-t pt-3"><span>Total à la livraison</span><span>{fmt(total+ship)}</span></p>
<Link href="/commande" className="block text-center mt-4 bg-[#b8862b] text-white py-3.5 rounded-full font-semibold hover:bg-[#9a6f1f]">Passer la commande</Link></div></div>; }
